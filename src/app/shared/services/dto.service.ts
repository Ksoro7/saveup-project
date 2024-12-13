import { Injectable } from '@angular/core';

import { CommonUtilitiesService } from './common-utilities.service';

@Injectable({
  providedIn: 'root'
})
export class DtoServicesService {
id :any;
nom: any;
login: any;
password: any;
email: any;
roles: any;
session: any;
  /*************************************************** Static models *********************************************************/
  Operator = {
    EQUAL: "EQUAL",
    LIKE: "LIKE",
    NONE: "NONE"
  };

  MyOrder = {
    ASC: "ASC",
    DESC: "DESC"
  };
  static TaskItem: any;

  Task() {
    return {
      "Accueil DO": "Accueil DO",
      "CEA": "Chef d'équipe centre d'appel",
      "Assistance technique Niveau 2": "Assistance technique Niveau 2",
      "Attente Maintenance Reseau": "Attente Maintenance Réseau",
      "BO Facturation": "BO Facturation",
      "BO Homologation": "BO Homologation",
      "BO Reclamation B2B": "BO Réclamation B2B",
      "BO Reclamation B2C": "BO Réclamation B2C",
      "BO Recouvrement": "BO Recouvrement",
      "Conduite Activite : Production inachevee": "Conduite d’Activité : Production inachevée",
      "Responsable de zone": "Responsable de zone",
      "Reception Ma box Orange": "Réception ma box Orange",
      "Equipe OSS": "Equipe OSS",
      "Exploitation service IP": "Exploitation service IP",
      "Exploitation Radius/TV": "Exploitation Radius/TV",
      "Maintenance BL ADSL": "Maintenance boucle locale ADSL",
      "Maintenance BL Fibre": "Maintenance boucle locale Fibre",
      "Provisionning et Production": "Provisionning et Production",
      "Parametrage adresse IP / messagerie": "Paramétrage adresse IP / messagerie",
      "Service Consommateur": "Service Consommateur",
      "SMC Fixe Niveau 2": "SMC Fixe Niveau 2",
      "Assistance Technique Niveau 2 B2B": "Assistance Technique Niveau 2 B2B",
      "Assistance Technique Niveau 2 B2C": "Assistance Technique Niveau 2 B2C",
      "SMC : Intervention Plateforme": "SMC : Intervention Plateforme",
      "SIS": "SIS",
      "Technicien": "Technicien intervention",
      "Technicien BL Fibre": "Technicien boucle locale Fibre",
      "TMC Application": "TMC Application",
      "TMC Facturation": "TMC Facturation",
      "Proccess wf maintenance": "Proccess wf maintenance",
      "Provisionning new Box": "Provisionning new Box",
      "SMS Client : debut SAV": "SMS Client : debut SAV",
      "SMS Client: depassement delai": "SMS Client: depassement delai",
      "SMS Client: fin SAV": "SMS Client: fin SAV",
      "Correction Radius": "Correction Radius"
    };
  }

  States(from?: string) {
    return {
      "Accueil DO": "app.corbeille.acceuil-do",
      "CEA": "app.corbeille.assistance-cea",
      "Assistance technique Niveau 2": "app.corbeille.assistance-niveau2",
      "BO Facturation": "app.corbeille.bo-facturation",
      "BO Homologation": "app.corbeille.bo-homologation",
      "BO Reclamation B2B": "app.corbeille.bo-reclamation-b2b",
      "BO Reclamation B2C": "app.corbeille.bo-reclamation-b2c",
      "BO Recouvrement": "app.corbeille.bo-recouvrement",
      "Conduite Activite : Production inachevee": "app.corbeille.conduite-activite-production-inachevee",
      "Equipe OSS": "app.corbeille.equipe-oss",
      "Exploitation service IP": "app.corbeille.exploitation-service-ip",
      "Exploitation Radius/TV": "app.corbeille.exploitation-radius-tv",
      "Maintenance BL ADSL": "app.corbeille.maintenance-bl-adsl",
      "Maintenance BL Fibre": "app.corbeille.maintenance-bl-fibre",
      "Provisionning et Production": "app.corbeille.provisionning-et-production",
      "Parametrage adresse IP / messagerie": "app.corbeille.parametrage-adresse-ip-messagerie",
      "Reception Ma box Orange": "app.corbeille.reception-ma-box-orange",
      "Responsable de zone": "app.corbeille.responsable-de-zone",
      "Service Consommateur": "app.corbeille.service-consommateur",
      "SMC Fixe Niveau 2": "app.corbeille.smc-fixe-niveau2",
      "Assistance Technique Niveau 2 B2B": "app.corbeille.assistance-technique-niveau2-b2b",
      "Assistance Technique Niveau 2 B2C": "app.corbeille.assistance-technique-niveau2-b2c",
      "SMC : Intervention Plateforme": "app.corbeille.smc",
      "SIS": "app.corbeille.sis",
      "Technicien": "app.corbeille.technicien",
      "Technicien BL Fibre": "app.corbeille.technicien-bl-fibre",
      "TMC Application": "app.corbeille.tmc-application",
      "TMC Facturation": "app.corbeille.tmc-facturation",
      "Correction Radius": "app.corbeille.correction-radius"
    };
  }

  varriablesTaskOffert() {
    return ["JADE_TICKET", "uidNomJade", "qualificationN1", "qualificationN2", "nd", "nomClient", "delai"];
  }

  varriablesTaskOffertLite() {
    return ["delai"];
  }

  varriablesMyTask() {
    return ["qualificationN1", "qualificationN2", "nd", "nomClient", "delai"];
  }

  varriablesSearchTask() {
    return ["loginClient", "nd", "nomClient"];
  }

  ItemsReassignTask() {
    return ["nomClient", "loginClient", "nd", "prestataire", "unite"];
  }

  ItemsReassignTaskBl() {
    return ["nomClient", "loginClient", "nd", "technologie", "prestataire", "blFibre", "uniteBl"];
  }

  varriablesArchive() {
    return ["technologie", "loginClient", "nd", "nomClient", "telephone1", "prestataire", "qualificationN1", "qualificationN2", "offre", "debit", "dateExpiration", "status", "categorie", "APTransport", "APDistribution", "ville", "mac", "sn", "validiteIN"];
  }

  VariablesCorbeille() {
    return [
      { name: "nomClient", value: "Nom client", icon: "none", align: "left", class: "col-sm-10" },
      { name: "technologie", value: "", icon: "none", align: "right", class: "col-sm-2" },
      { name: "loginClient", value: "Login", icon: "none", align: "left", class: "col-sm-8" },
      { name: "nd", value: "ND", icon: "icon-call-end", align: "right", class: "col-sm-4" }
    ];
  }

  VariablesSearch() {
    return [
      { value: 'variables.loginClient', isCriteria: true, valueShow: 'Login', name: 'loginClient', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" },
      { value: 'variables.nd', isCriteria: true, valueShow: 'ND', name: 'nd', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" },
      { value: 'variables.nomClient', isCriteria: true, valueShow: 'Nom client', name: 'nomClient', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" }
    ];
  }

  VariablesLists() {
    return [
      { value: 'variables.qualificationN1', isCriteria: true, valueShow: 'Qualificatif N1', name: 'qualificationN1', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" },
      { value: 'variables.qualificationN2', isCriteria: true, valueShow: 'Qualificatif N2', name: 'qualificationN2', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" },
      { value: 'variables.nd', isCriteria: true, valueShow: 'ND', name: 'nd', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" },
      { value: 'variables.nomClient', isCriteria: true, valueShow: 'Nom client', name: 'nomClient', showThisField: true, depth: 1, type: 'object', isHref: false, class: "col-sm-12" }
    ];
  }

 
  /************************************************* End Static models **********************************************************/



   constructor() {
      let obj : any = {};
      // obj = CommonUtilitiesService.IsUndefinedOrNull(obj) ? {} : obj;
      this.id = obj.id;
      this.nom = obj.nom;
      this.login = obj.login;
      this.password = obj.password;
      this.email = obj.email;
      this.roles = obj.roles;
      this.session = obj.session;
    }
    // Modèle Session
   Session = class {
    bpmService: any;
    bpmSessionId: any;
    status: any;
    loginTime: any;

    constructor(obj: any = {}) {
      // obj = CommonUtilitiesService.IsUndefinedOrNull(obj) ? {} : obj;
      this.bpmService = obj.bpmService;
      this.bpmSessionId = obj.bpmSessionId;
      this.status = obj.status;
      this.loginTime = obj.loginTime;
    }
  }

  // Modèle Commentaire
   Commentaire = class {
    title: any;
    dateCreation: any;
    content: any;
    acteur: any;
    constructor(obj: any = {}) {
      // obj = CommonUtilitiesService.IsUndefinedOrNull(obj) ? {} : obj;
      this.title = obj.title;
      this.dateCreation = obj.dateCreation;
      this.content = obj.content;
      this.acteur = obj.acteur;
    }
  }

  // Modèle TaskItem
   TaskItem = class {
    idDossier: any;
    idTache: any;
    procedure: any;
    etape: any;
    initiateur: any;
    dateCreateDossier: any;
    dateCreateTask: any;
    dateEndTache: any;
    etat: any;
    etatWorkcase: any;
    fileActivity: any;
    acteur: any;
    documents: any[];
    variables: any;

    constructor(obj: any = {}) {
      // obj = CommonUtilitiesService.IsUndefinedOrNull(obj) ? {} : obj;
      this.idDossier = obj.idDossier;
      this.idTache = obj.idTache;
      this.procedure = obj.procedure;
      this.etape = obj.etape;
      this.initiateur = obj.initiateur;
      this.dateCreateDossier = obj.dateCreateDossier;
      this.dateCreateTask = obj.dateCreateTask;
      this.dateEndTache = obj.dateEndTache;
      this.etat = obj.etat;
      this.etatWorkcase = obj.etatWorkcase;
      this.fileActivity = obj.fileActivity;
      this.acteur = obj.acteur;
      this.documents = obj.documents || [];
      this.variables = obj.variables || {};
    }
  }
  
  GetLabelTask(step: any): string {
    let tasks : { [key: string] : any} = this.Task();
    const keys = Object.keys(tasks);
    return keys[step] ? tasks[keys[step]] : "Tâche non trouvée";
  }
  

  TaskIntervention  () {
    return [
        {
            name: "Technicien",
            value: "Technicien intervention"
        }];
};

TaskInterventionBl  () {
  return [
      {
          name: "Technicien BL Fibre",
          value: "Technicien intervention BL fibre"
      }];
};
  }

 

