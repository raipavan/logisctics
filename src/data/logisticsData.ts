export interface LoadQueueRow {
  id: string;
  initials: string;
  tone: '1' | '2' | '3' | '4' | '5';
  shipper: string;
  laneAndTask: string;
  status: string;
  statusClass?: 'is-done' | 'is-you';
  age: string;
}

export interface PipelineStepItem {
  key: string;
  icon: string;
  name: string;
  cmd: string;
  time: string;
  doneTime?: string;
  state: 'is-done' | 'is-run' | '';
  progress?: number;
  logs: { text: string; isCmd?: boolean; active?: boolean }[];
}

export interface WorkflowChapter {
  title: string;
  body: string;
  image: string;
  alt: string;
}

export interface CommandTabItem {
  id: string;
  screenId: string;
  label: string;
  summary: string;
  linkLabel: string;
  linkHref: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const LOAD_QUEUE_ROWS: LoadQueueRow[] = [
  {
    id: 'PX-8841',
    initials: 'RT',
    tone: '1',
    shipper: 'Rotterdam to Chicago',
    laneAndTask: 'MSCU-492810 · 4 pallets split to LH-8342',
    status: 'Running',
    age: '1m',
  },
  {
    id: 'PX-8839',
    initials: 'AL',
    tone: '3',
    shipper: 'Atlanta to Laredo',
    laneAndTask: 'FTL reefer · locked $2,380 with carrier',
    status: 'Running',
    age: '4m',
  },
  {
    id: 'PX-8836',
    initials: 'CB',
    tone: '4',
    shipper: 'Port of Savannah',
    laneAndTask: 'CBP Entry 7501 · HS 8471.50 filed',
    status: 'Running',
    age: '9m',
  },
  {
    id: 'PX-8832',
    initials: 'HZ',
    tone: '2',
    shipper: 'Hamburg to Newark',
    laneAndTask: 'UN-1993 class 3 · safety officer sign-off',
    status: 'Needs you',
    statusClass: 'is-you',
    age: '14m',
  },
  {
    id: 'PX-8828',
    initials: 'DK',
    tone: '5',
    shipper: 'Dallas hub · Door B4',
    laneAndTask: 'Drayage slot moved to 07:30 · zero dwell',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '21m',
  },
  {
    id: 'PX-8824',
    initials: 'IN',
    tone: '3',
    shipper: 'Memphis to Detroit',
    laneAndTask: 'Invoice #6029 matched to GPS POD',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '29m',
  },
  {
    id: 'PX-8819',
    initials: 'LA',
    tone: '1',
    shipper: 'Long Beach Pier J',
    laneAndTask: '2 x 40ft HC · chassis reserved 05:45',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '36m',
  },
  {
    id: 'PX-8815',
    initials: 'FR',
    tone: '4',
    shipper: 'Frankfurt Cargo South',
    laneAndTask: 'AWB 020-9914 · customs release received',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '44m',
  },
  {
    id: 'PX-8811',
    initials: 'KC',
    tone: '5',
    shipper: 'Kansas City intermodal',
    laneAndTask: 'Rail ramp transfer · ETA updated 14:20',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '52m',
  },
  {
    id: 'PX-8807',
    initials: 'SE',
    tone: '3',
    shipper: 'Seattle Terminal 18',
    laneAndTask: 'Carrier payout queued · $1,940 settled',
    status: 'Cleared',
    statusClass: 'is-done',
    age: '1h',
  },
];

export const PIPELINE_STEPS: PipelineStepItem[] = [
  {
    key: 'ingest',
    icon: 'assets/icons/demo/postgres.svg',
    name: 'Ingest',
    cmd: 'edi-204 parse #PX-8841',
    time: '1s',
    state: 'is-done',
    logs: [
      { text: 'edi-204 parse --shipment PX-8841', isCmd: true },
      { text: '12 pallets, Rotterdam NL -> Chicago IL, due Friday 08:00' },
      { text: 'Vessel berth delay +38h detected on AIS feed' },
    ],
  },
  {
    key: 'route',
    icon: 'assets/icons/demo/kafka.svg',
    name: 'Route',
    cmd: 'route --air 4 --sea 8',
    time: '2s',
    state: 'is-done',
    logs: [
      { text: 'route solve --sla friday-0800 --cap 3200', isCmd: true },
      { text: 'Booked 4 priority pallets on LH-8342 AMS -> ORD' },
      { text: 'Held 8 stock pallets on ocean FCL MSCU-492810' },
    ],
  },
  {
    key: 'customs',
    icon: 'assets/icons/demo/pdf.svg',
    name: 'Clear',
    cmd: 'cbp-ace file --entry 7501',
    time: '3s',
    doneTime: '4s',
    state: 'is-run',
    progress: 0.68,
    logs: [
      { text: 'cbp-ace file --bol MSCU-492810 --awb 020-9914', isCmd: true, active: true },
      { text: 'HS 8471.50 verified across invoice and packing list', active: true },
      { text: 'Amended ISF accepted, customs release code 1C', active: true },
    ],
  },
  {
    key: 'dispatch',
    icon: 'assets/icons/demo/slack.svg',
    name: 'Book',
    cmd: 'dock assign --door B4',
    time: 'Queued',
    doneTime: '2s',
    state: '',
    logs: [
      { text: 'dock assign --hub chicago-west --door B4 --slot 07:30', isCmd: true },
      { text: 'Rate confirmation $640 signed by carrier MC-741902' },
      { text: 'Gate pass sent to driver ELD terminal' },
    ],
  },
  {
    key: 'audit',
    icon: 'assets/icons/demo/xlsx.svg',
    name: 'Audit',
    cmd: 'match --pod --gps',
    time: 'Queued',
    doneTime: '1s',
    state: '',
    logs: [
      { text: 'audit match --rate-con PX-8841 --pod --geofence', isCmd: true },
      { text: '0 detention minutes, weight and line items match' },
      { text: 'Approved for Friday settlement run' },
    ],
  },
];

export const WORKFLOW_CHAPTERS: WorkflowChapter[] = [
  {
    title: '1. Quotes and books freight lanes',
    body: 'PlexeusDesk reads incoming orders from your ERP or email inbox, compares live vessel, air cargo and truck lanes, and locks capacity within your spend ceiling.',
    image: 'videos/chapter-port.jpg',
    alt: 'Container ship docked under port gantry cranes while a cargo aircraft flies overhead and trucks move along the quay',
  },
  {
    title: '2. Schedules yard docks and customs',
    body: 'Bills of lading, HS tariff codes and customs filings are checked and submitted before arrival while warehouse doors adjust to real truck and vessel times.',
    image: 'videos/chapter-yard.jpg',
    alt: 'Aerial view of an intermodal freight yard with warehouse loading bays, yellow reach-stackers and parked trailers',
  },
  {
    title: '3. Audits delivery and freight billing',
    body: 'GPS arrival timestamps, signed delivery receipts and carrier rate confirmations are matched automatically so clean invoices settle without manual re-keying.',
    image: 'videos/chapter-corridor.jpg',
    alt: 'Freight trucks moving through a riverfront terminal gate beside a rail line and suspension bridge',
  },
];

export const COMMAND_TABS: CommandTabItem[] = [
  {
    id: 'tab-panel-reroute',
    screenId: 'tab-screen-reroute',
    label: 'Reroute a delay',
    summary: 'When a port berth or highway closes, PlexeusDesk rebooks urgent pallets before your customer asks and notifies your team only when a move crosses your cost cap.',
    linkLabel: 'Book a live walkthrough',
    linkHref: '#demo',
  },
  {
    id: 'tab-panel-carrier',
    screenId: 'tab-screen-carrier',
    label: 'Verify a carrier',
    summary: 'Before any tender is issued, PlexeusDesk checks operating authority, cargo insurance certificates, safety scores and live ELD telemetry links.',
    linkLabel: 'See autonomy rules',
    linkHref: '#functions',
  },
  {
    id: 'tab-panel-files',
    screenId: 'tab-screen-files',
    label: 'Read trade files',
    summary: 'Drop in PDF commercial invoices, Excel packing lists, EDI tenders and emails. Line items, weights and tariff codes map straight into customs and dispatch.',
    linkLabel: 'See the full desk',
    linkHref: '#desk',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Does PlexeusDesk run without human dispatchers?',
    answer: 'Yes. Quoting, carrier calls, dispatch, customs filing and invoice matching run continuously within your rate caps.',
  },
  {
    question: 'What still goes to a person instead of PlexeusDesk?',
    answer: 'Physical inspections, hazardous cargo waivers and spot loads above your dollar cap route straight to your lead.',
  },
  {
    question: 'How does PlexeusDesk book carriers by phone or email?',
    answer: 'It places carrier calls and emails directly, checks MC authority and insurance, and sends signed rate confirmations.',
  },
  {
    question: 'Which shipping modes and trade documents are supported?',
    answer: 'Ocean FCL and LCL, air cargo, truckload and drayage, including bills of lading, ISF and CBP Entry 7501.',
  },
  {
    question: 'How does PlexeusDesk connect to our ERP or WMS?',
    answer: 'Through standard EDI 204, 214 and 210 feeds, REST APIs or watched email inboxes without replacing your ledger.',
  },
  {
    question: 'How is PlexeusDesk pricing structured for shippers?',
    answer: 'Pricing is scoped to monthly shipment volume and active freight modes, with onboarding completed in two weeks.',
  },
];
