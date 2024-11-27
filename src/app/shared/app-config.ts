import { Utilities } from './services/utilities.service';
const _util = new Utilities();

/** ******************************************************************************************
 * Infos globales sur l'app 
 * *******************************************************************************************/

export const PROCESS_CONFIG = {
  processName: 'OCI_SAV_ADSL_FTTH_LTE_2018',
  appname: 'Sav',
  projectYear: _util.getCopyrightYear('2024'),
  copyright: 'Orange CI'
};


/** ******************************************************************************************
 * Application CONSTANT définition 
* ******************************************************************************************/

/** lister les variables du process */
export const VARIABLES_TO_SHOW = [
  // { "id": "1", "displayName": "Compte client", "key": "compteClient" },
  // { "id": "2", "displayName": "Raison sociale", "key": "nom" },
  { "id": "3", "displayName": "Interlocuteur", "key": "interlocuteur" },
  { "id": "4", "displayName": "Contact mobile", "key": "mobileClient" },
  // { "id": "5", "displayName": "Email", "key": "email" },
  // { "id": "6", "displayName": "Type de client", "key": "typeClient" },
  { "id": "7", "displayName": "Type de demande", "key": "typeCommande" },
  { "id": "8", "displayName": "Priorité", "key": "priorite" },
  { "id": "9", "displayName": "Commercial", "key": "commercial" },
  { "id": "10", "displayName": "Type de courrier", "key": "typeCourrier" },
  { "id": "11", "displayName": "Objet du courrier", "key": "objetCourrier" },
  { "id": "12", "displayName": "Secteur d'activité", "key": "secteurActivite" },
  { "id": "13", "displayName": "Effectif des employés", "key": "effectifEmployer" },
  { "id": "14", "displayName": "Manager marché", "key": "managerMarche" }
];

export const ROLE_ACCESS_FCT = [
  "Role_SAV_AFL_Initiateur",
        "Role_SAV_AFL_Responsable_Zone",
        "Role_SAV_AFL_Corner",
        "Role_SAV_AFL_ServiceConsommateur",
        "Role_SAV_AFL_OSS",
        "Role_SAV_AFL_Responsable_Zone_BL"
]

/** */
export enum TypeCommande {
  'ACTIVATION' = 'activation',
  'INTEGRATION' = 'integration',
  'COURRIER' = 'courrier',
  'MFC' = 'mfc',
  'PORTABILITE_B2B' = 'portabilite',
  'PORTABILITE_B2C' = 'portabilite_b2c',
  'DECOUVERTE' = 'decouverte',
}

export const TYPE_COURRIER: any[] = [
  { libelle: 'Courrier de résiliation' },
  { libelle: 'Courrier de migration en prépayé' },
  { libelle: "Courrier de demande d'ajout d'option" },
  { libelle: 'Courrier de modification' },
];

export const PRIORITE_LIST: any[] = [
  { libelle: 'Haut', value: 'Haut' },
  { libelle: 'Normal', value: 'Normal' },
];

export const EFFECTIF_LIST: any[] = [
  { id: 1, libelle: '0-10' },
  { id: 2, libelle: '10-50' },
  { id: 3, libelle: '50-100' },
  { id: 4, libelle: '100-500' },
  { id: 5, libelle: '500-1000' },
  { id: 5, libelle: 'supérieur à 1000' },
];

export const OPERATEUR_LIST: any[] = [
  { id: 1, libelle: 'MTN' },
  { id: 2, libelle: 'MOOV' },
];

export const MANAGER_VENTE_LIST: any[] = [
  {
    nom: 'COULIBALY Ahmed Namory',
    login: 'AHCOULIBALY',
    email: 'ahmed.coulibaly@orange.com',
    contact: '0709888049'
  },
  {
    nom: 'FOFANA Cynthia Laurette',
    login: 'lapia',
    email: 'cynthia.apia@orange.com',
    contact: '0708089860'
  },
  {
    nom: 'NGUESSAN Jean Philippe',
    login: 'jnguessan',
    email: 'philippe.nguessan@orange.com',
    contact: '0707600751'
  },
  {
    nom: 'IDO Frederic',
    login: 'fido',
    email: 'frederic.ido@orange.com',
    contact: '0708217272'
  }
];

export const SECTEUR_ACTIVITE = [
  { id: 1, libelle: 'Actuariat' },
  { id: 2, libelle: 'Aeronautique' },
  { id: 3, libelle: 'Agriculture' },
  { id: 4, libelle: 'Agroeconomie' },
  { id: 5, libelle: 'Agronomie' },
  { id: 6, libelle: 'Amenagement du Territoire' },
  { id: 7, libelle: 'Architecture' },
  { id: 8, libelle: 'Archivistique' },
  { id: 9, libelle: 'Banque' },
  { id: 10, libelle: 'Batiment' },
  { id: 11, libelle: 'Biochimie' },
  { id: 12, libelle: 'Biologie' },
  { id: 13, libelle: 'Biomedical' },
  { id: 14, libelle: 'Blanchisserie' },
  { id: 15, libelle: 'Boucherie' },
  { id: 16, libelle: 'Boulangerie' },
  { id: 17, libelle: 'Caisse' },
  { id: 18, libelle: 'Calligraphie/Serigraphie' },
  { id: 19, libelle: 'Carrelage' },
  { id: 20, libelle: 'Cartographie' },
  { id: 21, libelle: 'Chaudronnerie' },
  { id: 22, libelle: 'Chimie' },
  { id: 23, libelle: 'Coiffure' },
  { id: 24, libelle: 'Collectivites Territoriales' },
  { id: 25, libelle: 'Commerce et Administration des Entreprises' },
  { id: 26, libelle: 'Commerce/Ventes' },
  { id: 27, libelle: 'Communication' },
  { id: 28, libelle: 'Construction Metallique' },
  { id: 29, libelle: 'Controle de gestion/Audit' },
  { id: 30, libelle: 'Controle Industriel et Regulation Automatique' },
  { id: 31, libelle: 'Cosmetologie' },
  { id: 32, libelle: 'Couture/Broderie' },
  { id: 33, libelle: 'Criminologie' },
  { id: 34, libelle: 'Delegation medicale' },
  { id: 35, libelle: 'Economie' },
  { id: 36, libelle: 'Education/Enseignement' },
  { id: 37, libelle: 'Electrobiomedical' },
  { id: 38, libelle: 'Electrobobinage' },
  { id: 39, libelle: 'Electromecanique' },
  { id: 40, libelle: 'Electrotechnique/Electricite' },
  { id: 41, libelle: 'Elevage' },
  { id: 42, libelle: 'Energétique' },
  { id: 43, libelle: 'Entretien/Nettoyage' },
  { id: 44, libelle: 'Esthetique/Beaute' },
  { id: 45, libelle: 'Ferraillage' },
  { id: 46, libelle: 'Ferronnerie' },
  { id: 47, libelle: 'Finances/Comptabilite' },
  { id: 48, libelle: 'Fiscalite' },
  { id: 49, libelle: 'Foresterie' },
  { id: 50, libelle: 'Genie Civil/Travaux publics' },
  { id: 51, libelle: 'Genie Mecanique et Productique' },
  { id: 52, libelle: 'Geometre/Topographe' },
  { id: 53, libelle: 'Gestion des PME-PMI' },
  { id: 54, libelle: 'Hotellerie/Restauration' },
  { id: 55, libelle: 'Hydraulique' },
  { id: 56, libelle: 'Hygiene Industrielle' },
  { id: 57, libelle: 'Immobilier' },
  { id: 58, libelle: 'Imprimerie' },
  { id: 59, libelle: 'Industrie Agro-alimentaire' },
  { id: 60, libelle: 'Infographie' },
  { id: 61, libelle: 'Informatique de Gestion' },
  { id: 62, libelle: 'Journalisme' },
  { id: 63, libelle: 'Juridique/Droit' },
  { id: 64, libelle: 'Logistique/Transport' },
  { id: 65, libelle: 'Magasinage' },
  { id: 66, libelle: 'Maintenance des Systemes de Production' },
  { id: 67, libelle: 'Maintenance Informatique' },
  { id: 68, libelle: 'Maintenance vehicules et engins' },
  { id: 69, libelle: 'Management' },
  { id: 70, libelle: 'Marketing' },
  { id: 71, libelle: 'Mecanique et Automatisme Industriel' },
  { id: 72, libelle: 'Medecine/Sante' },
  { id: 73, libelle: 'Menuiserie' },
  { id: 74, libelle: 'Meteorologie' },
  { id: 75, libelle: 'Mines/Geologie/Petrole' },
  { id: 76, libelle: 'Moteurs et Equipements Motorises' },
  { id: 77, libelle: 'Musique' },
  { id: 78, libelle: 'NTIC' },
  { id: 79, libelle: 'Optique/Lunetterie' },
  { id: 80, libelle: 'Peche' },
  { id: 81, libelle: 'Peinture' },
  { id: 82, libelle: 'Pharmacie' },
  { id: 83, libelle: 'Philosophie' },
  { id: 84, libelle: 'Photographie' },
  { id: 85, libelle: 'Plomberie' },
  { id: 86, libelle: 'Psychologie' },
  { id: 87, libelle: 'Qualite' },
  { id: 88, libelle: 'Ressources Animales et Halieutiques' },
  { id: 89, libelle: 'Ressources Humaines' },
  { id: 90, libelle: 'Sciences halieutes' },
  { id: 91, libelle: 'Sciences politiques' },
  { id: 92, libelle: 'Sciences sociales' },
  { id: 93, libelle: 'Secretariat' },
  { id: 94, libelle: 'Securite/Défense' },
  { id: 95, libelle: 'Sociologie' },
  { id: 96, libelle: 'Soudure' },
  { id: 97, libelle: 'Sports' },
  { id: 98, libelle: 'Statistiques' },
  { id: 99, libelle: 'Tapisserie' },
  { id: 100, libelle: 'Telecommunications' },
  { id: 101, libelle: 'Thermodynamique' },
  { id: 102, libelle: 'Topographie' },
  { id: 103, libelle: 'Tourisme/Loisirs' },
  { id: 104, libelle: 'Traduction/Interprétariat' },
  { id: 105, libelle: 'Transit/Transport' },
  { id: 106, libelle: 'Transport (Chauffeur)' },
  { id: 107, libelle: 'Urbanisme' },
  { id: 108, libelle: 'Vitrerie' },
  { id: 109, libelle: 'Zootechnie' },
];
