import type { DivisionId } from './servicesData';

type Scope = { heading: string; description: string; items: string[]; anchor?: string };
type Profile = {
  introduction: string;
  illustration: string;
  caption: string;
  sections: Scope[];
};

export const profiles: Record<DivisionId, Profile> = {
  'mineral-exploration': {
    introduction: 'An exploration programme starts with a geological question. Where is the mineralisation likely to continue, and which observations will tell us most about it? We use the deposit setting, available data, statutory requirements and budget to plan each stage of fieldwork.',
    illustration: 'model', caption: 'An orebody model alongside rock exposures and mapped geological structures.',
    sections: [
      {
        heading: 'Exploration targets and field surveys',
        description: 'We review existing maps and survey data to identify targets. Field observations then help us decide which areas warrant closer investigation.',
        items: ['Exploration target generation', 'Exploration programme design and management', 'Topographic and drone (UAV) mapping', 'GIS data compilation and mapping', 'Geophysical surveys', 'Structural geological mapping', 'Geochemical surveys', 'Remote exploration'],
      },
      {
        heading: 'Drilling and sampling',
        description: 'We plan how to expose and sample the target, supervise drilling and record the rock types and structures encountered.',
        items: ['Pitting, trenching and shallow drilling', 'Core and non-core chip logging and sampling', 'Structural core orientation', 'Drill rig management', 'On-shaft exploration projects', 'Contract geological services'],
      },
      {
        heading: 'Resource estimation', anchor: 'resource-estimation',
        description: 'We check the exploration database before building explicit and implicit 3D geological models. These models define the deposit boundaries used in geostatistical analysis and resource estimates.',
        items: ['Database design, compilation, review and validation', 'Quality assurance and quality control (QA/QC) system design, implementation and auditing', 'Resource management systems', 'Implicit and explicit 3D modelling and wireframing', 'Mineral resource estimation, audits and due diligence', 'Conversion of manual records to digital data', 'Statistics and geostatistics', 'Technical reporting'],
      },
    ],
  },
  'mine-planning': {
    introduction: 'We prepare mine plans and prefeasibility studies for metal deposits including gold, copper, iron ore and lithium, as well as limestone, granite, industrial sand and aggregate operations. The studies link the resource model to a practical production schedule and financial assessment.',
    illustration: 'mining-landscape', caption: 'Illustration of undeveloped terrain and a possible open-pit layout.',
    sections: [
      {
        heading: 'Mine design and scheduling',
        description: 'We compare extraction options, assess the cut-off grade and sequence production over the life of the mine.',
        items: ['Open-pit optimisation', 'Underground mine design', 'Trade-off studies', 'Life-of-mine (LOM) schedules', 'Cut-off grade strategy'],
      },
      {
        heading: 'Equipment and infrastructure',
        description: 'The production rate determines the fleet, processing and site infrastructure needed to operate the mine.',
        items: ['Equipment selection and fleet sizing', 'Flowsheet design and metallurgy', 'Site infrastructure engineering', 'Power, water and logistics'],
      },
      {
        heading: 'Financial assessment',
        description: 'We test the proposed design against changes in cost and revenue assumptions, taking account of applicable reporting codes.',
        items: ['Capital and operating cost (CAPEX and OPEX) audits', 'Discounted cash flow (DCF) modelling', 'Sensitivity and risk analysis'],
      },
    ],
  },
  'mineral-economics': {
    introduction: 'We provide independent financial models and valuations throughout the life of a mineral project. Our mineral economists review exploration, mining and processing assumptions alongside costs and expected revenues. The valuation reflects the reporting requirements of the relevant jurisdiction.',
    illustration: 'samples', caption: 'Mineral exposure documented in the field with a pen for scale.',
    sections: [
      {
        heading: 'Asset and project review',
        description: 'We examine the assumptions behind the project valuation and identify which uncertainties have the greatest effect on the result.',
        items: ['Asset and mineral asset valuation', 'Financial due diligence studies', 'Sensitivity studies and analysis', 'Project viability opinions', 'Feasibility studies and financial reporting'],
      },
      {
        heading: 'Transactions and business planning',
        description: 'Our team draws on experience in investment banking, operations and technical services to advise on mining transactions and financing structures.',
        items: ['Fairness opinions', 'Revenue forecasting', 'Business planning and turnaround strategy', 'Advice on mergers, acquisitions and restructuring'],
      },
    ],
  },
  'environment-esg': {
    introduction: 'Our environmental scientists support mineral projects from early development through operations, closure and rehabilitation. We combine site studies, on-site management and community consultation to help operators maintain environmental, social and governance practices.',
    illustration: 'water', caption: 'Exposed rock and standing water at a quarry site.',
    sections: [
      {
        heading: 'Permits and clearances',
        description: 'We prepare applications, review existing permissions and help project teams manage renewals.',
        items: ['Permit and licence applications', 'Environmental authorisation applications', 'Water use licence applications', 'Licence management and renewals', 'Consent to Establish (CTE) and Consent to Operate (CTO)', 'Forest and wildlife clearances'],
      },
      {
        heading: 'Impact assessment and community',
        description: 'We study local conditions and work with stakeholders to identify how a proposed project may affect people, habitats and land use.',
        items: ['Environmental impact and basic assessments', 'Environmental management, closure and rehabilitation planning', 'Social impact and development plans', 'Stakeholder engagement and public participation', 'Ecology and biodiversity surveys'],
      },
      {
        heading: 'Site monitoring and controls',
        description: 'We review emissions, waste streams and disturbance from mining activities and help operators put controls in place.',
        items: ['Environmental monitoring', 'Air quality and dust management', 'Noise and blast vibration audits', 'Tailings and effluent management', 'Hazardous waste and chemical handling'],
      },
      {
        heading: 'Management and reporting',
        description: 'We help site teams organise responsibilities, document performance and check compliance.',
        items: ['ISO management system implementation', 'Environmental audits and due diligence', 'Project management', 'Annual reporting', 'Compliance alignment', 'Safety, health, environment and quality (SHEQ)'],
      },
    ],
  },
  'remote-sensing-gis': {
    introduction: 'We combine aerial surveys, image processing and geographic information systems (GIS) to map sites and monitor change. The same methods support resource monitoring, urban planning, agriculture, infrastructure development and environmental management.',
    illustration: 'drone-mapping', caption: 'Drone imagery and elevation data used to map a survey area.',
    sections: [
      {
        heading: 'Aerial mapping and surveying', anchor: 'aerial-mapping',
        description: 'We collect aerial imagery and survey measurements to describe the ground surface. A terrain model gives planners a consistent view of elevations and landforms across the site.',
        items: ['Drone and UAV surveys', 'Topographic maps and digital terrain models'],
      },
      {
        heading: 'Remote sensing and imagery analysis',
        description: 'We interpret aerial and satellite images to identify surface features and compare conditions between survey dates.',
        items: ['Image processing and interpretation', 'Monitoring changes in land use and surface conditions'],
      },
      {
        heading: 'GIS and spatial analytics',
        description: 'We combine field observations, imagery and mapped features in a common coordinate system so project teams can compare locations and plan further work.',
        items: ['Spatial data integration', 'Thematic mapping and spatial analysis'],
      },
    ],
  },
  hydrogeology: {
    introduction: 'We investigate groundwater conditions for major and minor mineral operations, quarries, stone crushers and industrial sites. The work covers long-term water supply, dewatering and the potential effects of a project on local water resources.',
    illustration: 'strata', caption: 'Conceptual geological layers shown at progressively finer scales.',
    sections: [
      {
        heading: 'Groundwater investigations',
        description: 'We assess how groundwater moves through the site and use numerical aquifer models to examine water availability and potential inflows.',
        items: ['Groundwater investigations and numerical aquifer modelling', 'Long-term water supply assessments for processing plants'],
      },
      {
        heading: 'Dewatering and environmental studies',
        description: 'We design dewatering schemes for open pits and underground workings and assess the potential impacts of pumping for regulatory approvals.',
        items: ['Open-pit and underground dewatering system design', 'Environmental impact assessment and water compliance'],
      },
    ],
  },
  geotechnical: {
    introduction: 'Geotechnical investigations connect geological observations to mine design. We examine rock and soil conditions at feasibility stage and during operations, including at stone crushing plants.',
    illustration: 'field-compass', caption: 'A geological compass used to record the orientation of exposed rock structures.',
    sections: [
      {
        heading: 'Rock and soil conditions',
        description: 'We characterise the ground that will support excavations, structures and waste facilities. The findings help designers identify how the ground could fail.',
        items: ['Ground engineering', 'Rock mechanics', 'Soil characterisation'],
      },
      {
        heading: 'Slope and excavation stability',
        description: 'We assess how rock structure affects slope angles and excavation stability. Our design work considers operating constraints and regulatory requirements.',
        items: ['Open-pit slope design', 'Underground excavation stability', 'Foundations and waste infrastructure'],
      },
    ],
  },
};
