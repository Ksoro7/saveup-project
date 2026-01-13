import { IConfig } from 'ngx-mask';

/** global configuration for input mask */
export const MASK_GLOBAL_CONFIG: Partial<IConfig> = {
  specialCharacters: ['-', '/', '(', ')', '.', ':', ' ', '+', ',', '@', '[', ']', '"', "'"],
  validation: false,
  patterns: {
    '0': {
      pattern: new RegExp('\\d'),
    },
    '9': {
      pattern: new RegExp('\\d'),
      optional: true,
    },
    X: {
      pattern: new RegExp('\\d'),
      symbol: '*',
    },
    'Z': { pattern: new RegExp('\[A-Z\]') },
    'A': {
      pattern: new RegExp('[a-zA-Z0-9]'),
    },
    'S': {
      pattern: new RegExp('[a-zA-Z]'),
    },
    'd': {
      pattern: new RegExp('\\d'),
    },
    'm': {
      pattern: new RegExp('\\d'),
    },
    'M': {
      pattern: new RegExp('\\d'),
    },
    'H': {
      pattern: new RegExp('\\d'),
    },
    'h': {
      pattern: new RegExp('\\d'),
    },
    's': {
      pattern: new RegExp('\\d'),
    },
    'p': {
      pattern: new RegExp('(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)'),
    },
  }
};

/** Défault request contrat */
export class RequestBase {
  startIndex: number;
  lastIndex: number;
  takeAll: boolean;
  operatorToUse: string;
  orderBy: string;
  isNotificationToShow: boolean;
  titleNotificationToShow: string;
  notificationToShow: string;
  showLoader: boolean;

  constructor(
    startIndex: number,
    lastIndex: number,
    takeAll: boolean,
    operatorToUse: string,
    orderBy: string,
    isNotificationToShow: boolean,
    titleNotificationToShow: string,
    notificationToShow: string,
    showLoader: boolean
  ) {
    this.startIndex = startIndex || 1;
    this.lastIndex = lastIndex || 8;
    this.takeAll = takeAll || false;
    this.operatorToUse = operatorToUse || 'NONE';
    this.orderBy = orderBy || 'DESC';
    this.isNotificationToShow = isNotificationToShow || false;
    this.titleNotificationToShow = titleNotificationToShow || '';
    this.notificationToShow = notificationToShow || '';
    this.showLoader = showLoader ? true : showLoader;
  }

  object(): any {
    return {
      startIndex: this.startIndex,
      lastIndex: this.lastIndex,
      takeAll: this.takeAll,
      operatorToUse: this.operatorToUse,
      orderBy: this.orderBy,
      isNotificationToShow: this.isNotificationToShow,
      titleNotificationToShow: this.titleNotificationToShow,
      notificationToShow: this.notificationToShow,
      showLoader: this.showLoader,
    };
  }
}

/** Data Model */
export interface Actor {
  id: string;
  nom: string;
  login: string;
  password: string;
  email: string;
  roles: string[];
}

export interface Commentaire {
  title: string;
  dateCreation: string;
  date: string;
  content: string;
  acteur: string;
}

export interface DocumentW4 {
  type: string;
  fileName: string;
  nativeObjectId?: string;
  data: string;
  visibility?: boolean;
  author?: boolean;
}

export interface Session {
  bpmService: any;
  bpmSessionId: any;
  login: string;
  password: string;
  status: boolean;
  loginTime: string;
}

export interface TaskItem {
  idTache: string;
  idDossier: string;
  procedure: string;
  revision: number;
  etape: string;
  initiateur: string;
  dateCreateDossier: string;
  responsable: string;
  dateEndDossier: string;
  dateCreateTask: string;
  dateEndTache: string;
  etat: string;
  etatWorkcase: string;
  fileActivity: string;
  acteur: string;
  loginActeur: string;
  dateDebut: string;
  dateFin: string;
  role: string;
  color: string;
  variables: any;
  displayName?: string;
  passDelai: string
}

export const STATES_WORKCASE =  [
  { libelle: "En cours", value: "4" },
  { libelle: "Terminé", value: "501" },
  { libelle: "Annulé", value: "502" }
]

export const INTERFACESLA = {
  "id":"",
  "code":"",
  "sla":"",
  }