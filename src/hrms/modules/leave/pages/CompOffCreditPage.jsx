import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Check, X, ArrowLeft, CalendarPlus, Clock, CheckCircle2, Award, RotateCcw } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { Select } from '@/components/common/Select';
import { Textarea } from '@/components/common/Textarea';
import { DatePicker } from '@/components/common/DatePicker';
import { useAuth } from '@/contexts/AuthContext';
import { useAccess } from '@core/permissions/crm';
import { useToast } from '@/contexts/ToastContext';
import { leaveService } from '@/modules/leave/services/leave.service';
import { todayIso } from '@/modules/attendance/utils/punch';

export const CompOffCreditPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { has } = useAccess();
  const toast = useToast();
  const empId = user?.employeeId ?? '';
  const canApprove = has('leave.approve');
  const canViewAll = has('leave.view_all');

  const [credits, setCredits] = useState([]);
  const [coBalance, setCoBalance] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Request Modal
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [workedDate, setWorkedDate] = useState(todayIso);
  const [days, setDays] = useState('1');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Review Modal
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [reviewAction, setReviewAction] = useState('Approved');
  const [reviewerNote, setReviewerNote] = useState('');

  const load = async () => {
    try {
      const [list, balances] = await Promise.all([
        leaveService.getCompOffCredits(),
        empId ? leaveService.getBalances(empId).catch(() => []) : Promise.resolve([]),
      ]);
      setCredits(list || []);
      const co = (balances || []).find((b) => String(b.leaveType).includes('Compensatory') || b.code === 'CO');
      setCoBalance(co || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load C-Off credits', 'Error');
    }
  };

  useEffect(() => {
    load();
  }, [empId]);

  const filtered = useMemo(() => {
    return credits.filter((c) => {
      if (!canViewAll && c.employeeId !== empId) return false;
      if (selectedStatus !== 'all' && c.status !== selectedStatus) return false;
      return true;
    });
  }, [credits, canViewAll, empId, selectedStatus]);

  const metrics = useMemo(() => {
    const scoped = canViewAll ? credits : credits.filter((c) => c.employeeId === empId);
    const pending = scoped.filter((c) => c.status === 'Pending').length;
    const approvedDays = scoped
      .filter((c) => c.status === 'Approved')
      .reduce((s, c) => s + (Number(c.days) || 0), 0);
    return { total: scoped.length, pending, approvedDays };
  }, [credits, canViewAll, empId]);

  const handleApply = async () => {
    if (!workedDate || !reason.trim()) {
      toast.error('Please choose the worked date and enter a reason.', 'Missing details');
      return;
    }
    setSubmitting(true);
    try {
      await leaveService.requestCompOffCredit({
        workedDate,
        days: Number(days),
        reason: reason.trim(),
      });
      toast.success('C-Off credit request submitted for approval.', 'Request Submitted');
      setIsApplyOpen(false);
      setReason('');
      setDays('1');
      load();
    } catch (err) {
      toast.error(err.message || 'Could not submit C-Off credit request', 'Error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenReview = (item, action) => {
    setSelectedItem(item);
    setReviewAction(action);
    setReviewerNote('');
    setIsReviewOpen(true);
  };

  const handleConfirmReview = async () => {
    if (!selectedItem) return;
    try {
      await leaveService.reviewCompOffCredit(selectedItem.id, reviewAction, reviewerNote.trim());
      toast.success(
        reviewAction === 'Approved'
          ? `Approved ${selectedItem.days} day C-Off credit for ${selectedItem.employeeName}.`
          : `Rejected C-Off credit request.`,
        'Review Saved'
      );
      setIsReviewOpen(false);
      load();
    } catch (err) {
      toast.error(err.message || 'Could not save review', 'Error');
    }
  };

  const columns = [
    {
      key: 'appliedOn',
      header: 'Requested On',
      sortable: true,
      className: 'font-mono text-xs whitespace-nowrap w-28 tabular-nums text-slate-600 dark:text-slate-400',
    },
    ...(canViewAll
      ? [
          {
            key: 'employeeName',
            header: 'Staff Member',
            sortable: true,
            className: 'min-w-[180px] whitespace-nowrap',
            render: (r) => (
              <div>
                <span className="font-bold text-slate-900 dark:text-white text-xs">{r.employeeName}</span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  {r.employeeId} • {r.department}
                </p>
              </div>
            ),
          },
        ]
      : []),
    {
      key: 'workedDate',
      header: 'Worked Date',
      sortable: true,
      className: 'font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap tabular-nums',
    },
    {
      key: 'days',
      header: 'Credit Days',
      className: 'whitespace-nowrap',
      render: (r) => (
        <span className="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 font-bold text-xs tabular-nums">
          +{r.days} {Number(r.days) === 0.5 ? 'Half Day' : 'Day'}
        </span>
      ),
    },
    {
      key: 'reason',
      header: 'Work / Duty Justification',
      className: 'max-w-xs truncate',
      render: (r) => (
        <p className="text-xs text-slate-600 dark:text-slate-300 truncate max-w-xs" title={r.reason}>
          {r.reason}
        </p>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      className: 'whitespace-nowrap',
      render: (r) => <StatusBadge status={r.status} size="sm" />,
    },
    {
      key: 'reviewer',
      header: 'Reviewer / Pending With',
      className: 'whitespace-nowrap',
      render: (r) =>
        r.status === 'Pending' ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 text-xs font-medium whitespace-nowrap">
            Pending with {r.pendingWith || 'Dharmendra Goyal (Executive Director)'}
          </span>
        ) : (
          <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
            {r.reviewedBy || '—'}
          </span>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right whitespace-nowrap',
      render: (r) => {
        if (!canApprove || r.status !== 'Pending' || (r.employeeId === empId && user?.role !== 'Managing Director')) {
          return (
            <span className="text-[11px] text-slate-400 italic whitespace-nowrap">
              {r.status === 'Pending' ? 'Awaiting approval' : r.reviewerNote || 'Processed'}
            </span>
          );
        }
        return (
          <div className="flex items-center justify-end gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-800/60 dark:text-rose-400 dark:hover:bg-rose-950/50"
              onClick={() => handleOpenReview(r, 'Rejected')}
              leftIcon={<X className="w-3.5 h-3.5" />}
            >
              Reject
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleOpenReview(r, 'Approved')}
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Approve
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="C-Off Credit (Compensatory Off)"
        description="Claim compensatory off credit for working on weekly offs, public holidays, or field emergencies."
        breadcrumbs={[
          { label: 'Dashboard', path: '/hr' },
          { label: 'Leave', path: '/hr/leave' },
          { label: 'C-Off Credit' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/hr/leave')}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Leave Hub
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsApplyOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Request C-Off Credit
            </Button>
          </div>
        }
      />

      {/* CRM Stat Cards */}
      <section className="stat-grid">
        <div className="card stat-card tone-info">
          <div className="stat-top">
            <span className="stat-icon">
              <CalendarPlus size={20} />
            </span>
            <h3>Total Requests</h3>
          </div>
          <strong className="stat-value">{metrics.total}</strong>
          <div className="stat-meta">
            <span className="muted">C-Off credit claims</span>
          </div>
        </div>

        <div className="card stat-card tone-warning">
          <div className="stat-top">
            <span className="stat-icon">
              <Clock size={20} />
            </span>
            <h3>Pending Approval</h3>
          </div>
          <strong className="stat-value">{metrics.pending}</strong>
          <div className="stat-meta">
            <span className="muted">Awaiting review</span>
          </div>
        </div>

        <div className="card stat-card tone-success">
          <div className="stat-top">
            <span className="stat-icon">
              <CheckCircle2 size={20} />
            </span>
            <h3>Credited Days</h3>
          </div>
          <strong className="stat-value">{metrics.approvedDays}</strong>
          <div className="stat-meta">
            <span className="muted">Added to CO quota</span>
          </div>
        </div>

        <div className="card stat-card tone-amber">
          <div className="stat-top">
            <span className="stat-icon">
              <Award size={20} />
            </span>
            <h3>Available CO Balance</h3>
          </div>
          <strong className="stat-value">{coBalance ? coBalance.available : '—'}</strong>
          <div className="stat-meta">
            <span className="muted">Ready to apply</span>
          </div>
        </div>
      </section>

      <DataTable
        compact={true}
        columns={columns}
        data={filtered}
        keyField="id"
        searchPlaceholder="Search C-Off requests by name, date, reason..."
        searchFields={['employeeName', 'employeeId', 'workedDate', 'reason']}
        filterComponent={
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-40">
              <Select
                size="sm"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                options={[
                  { label: 'All Statuses', value: 'all' },
                  { label: 'Pending', value: 'Pending' },
                  { label: 'Approved', value: 'Approved' },
                  { label: 'Rejected', value: 'Rejected' },
                ]}
              />
            </div>
            {selectedStatus !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedStatus('all')}
                className="link-button text-xs flex items-center gap-1 text-rose-600"
              >
                <RotateCcw size={13} /> Reset
              </button>
            )}
          </div>
        }
      />

      {/* Request C-Off Credit Modal */}
      <Modal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        title="Request C-Off Credit"
        description="Submit a claim for working on a weekly off, holiday, or extra shift duty."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsApplyOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleApply} isLoading={submitting}>
              Submit Request
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DatePicker
              label="Date Worked"
              isRequired
              value={workedDate}
              max={todayIso()}
              onChange={(e) => setWorkedDate(e.target.value)}
            />
            <Select
              label="Credit Duration"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              options={[
                { label: 'Full Day (1.0 Credit)', value: '1' },
                { label: 'Half Day (0.5 Credit)', value: '0.5' },
              ]}
            />
          </div>
          <Textarea
            label="Work / Site Duty Justification"
            isRequired
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Worked on Sunday for Bhilwara core logging / urgent client survey"
            rows={3}
          />
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        title={`${reviewAction} C-Off Credit`}
        description={`Review C-Off credit request by ${selectedItem?.employeeName}.`}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsReviewOpen(false)}>
              Cancel
            </Button>
            <Button
              variant={reviewAction === 'Approved' ? 'primary' : 'danger'}
              size="sm"
              onClick={handleConfirmReview}
            >
              Confirm {reviewAction}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1 border border-slate-200">
            <p><strong>Employee:</strong> {selectedItem?.employeeName} ({selectedItem?.employeeId})</p>
            <p><strong>Worked Date:</strong> {selectedItem?.workedDate}</p>
            <p><strong>Credit Requested:</strong> +{selectedItem?.days} day(s)</p>
            <p><strong>Reason:</strong> {selectedItem?.reason}</p>
          </div>
          <Textarea
            label="Reviewer Comments"
            value={reviewerNote}
            onChange={(e) => setReviewerNote(e.target.value)}
            placeholder="Optional remarks..."
            rows={2}
          />
        </div>
      </Modal>
    </div>
  );
};
