import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class CommonUtilitiesService { 
  constructor() {}
  startIndex = 1;
  lastIndex = 8;
  takeAll = false;
  operatorToUse = "NONE";
  orderBy = "DESC";
  isNotificationToShow = false;
  titleNotificationToShow = "";
  notificationToShow = "";
  showLoader : boolean = true; 
  // Fonction pour convertir une chaîne en Date
  toDate(value: string): Date {
    const dateRegExp = /^\/Date\((.*?)\)\/$/;
    const date = dateRegExp.exec(value);
    return new Date(parseInt(date![1]));
  }
  // Formater un nombre avec des séparateurs de milliers
  formatMillier(nombre: string): string {
    let sep = ' ';
    let reg = /(\d+)(\d{3})/;

    while (reg.test(nombre)) {
      nombre = nombre.replace(reg, '$1' + sep + '$2');
    }
    return nombre;
  }
  // Supprimer les espaces de formatage
  formatMillierRec(nombre: string): string {
    let reg = new RegExp('\\ ', 'g');
    return nombre.trim().replace(reg, '');
  }
  // Formatage d'un numéro en ajoutant des espaces après chaque 2 chiffres
  formatContact(nombre: string): string {
    let sep = ' ';
    let reg = /(\d+)(\d{2})/;

    while (reg.test(nombre)) {
      nombre = nombre.replace(reg, '$1' + sep + '$2');
    }
    return nombre;
  }
  // Formatage avancé de numéro (exemple : numéro de téléphone)
  formatContact2(nombre: string): string {
    if (!this.isNullOrEmptyValue(nombre) && nombre.length <= 14) {
      nombre = nombre.replace(/ /g, '');
      let value = nombre.replace(/[^0-9]+/g, '');
      if (nombre.length > 1) {
        nombre = value.replace(/\B(?=(\d{2})+(?!\d))/g, ' ');
      } else {
        nombre = value;
      }
    } else if (!nombre) {
      // Ne rien faire
    } else {
      nombre = nombre.replace(/ /g, '');
      let value = nombre.slice(0, -1);
      nombre = value.replace(/\B(?=(\d{2})+(?!\d))/g, ' ');
    }
    return nombre;
  }
  // Vérifier si une valeur est vide ou null
  isNullOrEmptyValue(value: any): boolean {
    return value === null || value === undefined || value === '';
  }
  // Calculer la différence entre deux dates
  dateDiff(date1: Date, date2: Date) {
    let diff: any = {}; // Initialisation du retour
    let tmp = Math.floor((date2.getTime() - date1.getTime()) / 1000);
    diff.sec = tmp % 60;
    tmp = Math.floor((tmp - diff.sec) / 60);
    diff.min = tmp % 60;
    tmp = Math.floor((tmp - diff.min) / 60);
    diff.hour = tmp % 24;
    diff.day = Math.floor((tmp - diff.hour) / 24);
    return diff;
  }
  // Formatage d'une date en JSON
  dateJsonFormat(date: Date): string | null {
    if (this.isNullOrEmptyValue(date)) return null;
    return `/Date(${date.getTime()})/`;
  }
  // Calculer l'âge basé sur une date de naissance
  getAge(birthDate: Date, now: Date): string {
    let days = now.getDate() - birthDate.getDate();
    if (days < 0) {
      now.setMonth(now.getMonth() - 1);
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    let months = now.getMonth() - birthDate.getMonth();
    if (months < 0) {
      now.setFullYear(now.getFullYear() - 1);
      months += 12;
    }
    let years = now.getFullYear() - birthDate.getFullYear();
    return years + ' ans';
  }
  // Fonction pour formatter une date UTC
  formatUTCDate(date: Date): number | null {
    if (this.isNullOrEmptyValue(date)) return null;
    return Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      date.getHours(),
      date.getMinutes(),
      date.getSeconds()
    );
  }
  // Vérifier si un tableau contient des éléments
  arrayContainItems(array: any[]): boolean {
    return !this.isNullOrEmptyValue(array) && array.length > 0;
  }
  // Supprimer un élément d'un tableau
  removeItem(array: any[], key: string, value: any): void {
    let index = array.findIndex((item) => item[key] === value);
    if (index !== -1) {
      array.splice(index, 1);
    }
  }
  // Ajouter du texte dans la console
  writeInConsole(text: string): void {
    console.log(text);
  }

  RequestSw(
    startIndex?: number,
    lastIndex?: number,
    takeAll: boolean = false,
    operatorToUse: string = "NONE",
    orderBy: string = "DESC",
    isNotificationToShow: boolean = false,
    titleNotificationToShow: string = "",
    notificationToShow: string = "",
    showLoader: boolean=true
  ): void {
    this.startIndex = startIndex || 1;
    this.lastIndex = lastIndex || 8;
    this.takeAll = takeAll;
    this.operatorToUse = operatorToUse;
    this.orderBy = orderBy;
    this.isNotificationToShow = isNotificationToShow;
    this.titleNotificationToShow = titleNotificationToShow;
    this.notificationToShow = notificationToShow;
    this.showLoader = this.isNullOrEmptyValue(showLoader) ? true : showLoader;
  }
convertArrayToObject(array: Array<{ key: string; value: any }>): { [key: string]: any } {
  const object: { [key: string]: any } = {};
  array.forEach((item) => {
    object[item.key] = item.value;
  });
  return object;
}

transResponse(data: any): any {

  if (this.isNullOrEmptyValue(data)) {
      return null;
  }

  if (!this.IsJsonString(data)) {
      return data;
  }

  const response = JSON.parse(data);

  return response;
};


IsJsonString = function (str : any) {
  try {
      JSON.parse(str);
  } catch (e) {
      return false;
  }
  return true;
};

statutResolu() {
  return [
    { key: 'Résolu et clôturé', value: 'Résolu et clôturé' },
    { key: 'Non résolu et clôturé', value: 'Non résolu et clôturé' }
  ];
}

IsUndefinedOrNull(object: any): boolean {
  return object === null || typeof object === "undefined";
}

listEntreprisePrestataire() {
  const value = [
    {
      id: "33238297",
      nom: "CIC",
      login: "cic",
      password: null,
      email: null,
      roles: []
    },
    {
      id: "33446273",
      nom: "AWALE",
      login: "awale",
      password: null,
      email: null,
      roles: []
    }
  ];

  return value;
}
listEntreprisePrestataireBl() {
  const value = [
    {
      id: "33238297",
      nom: "CIC",
      login: "cic",
      password: null,
      email: null,
      roles: []
    }
  ];

  return value;
}

objectIsNull(object: any): boolean {
  let valueBool = false;

  if (!this.isNullOrEmptyValue(object)) {
    for (const key in object) {
      if (object.hasOwnProperty(key)) {
        if (typeof object[key] === "object") {
          if (Array.isArray(object[key])) {
            if (object[key].length > 0) {
              valueBool = true;
              break;
            }
          } else {
            valueBool = this.objectIsNull(object[key]);
            if (valueBool) break;
          }
        } else {
          if (!this.isNullOrEmptyValue(object[key])) {
            valueBool = true;
            break;
          }
        }
      }
    }
  }

  return valueBool;
}


matchPriorite() { 
return  [
  { "offre": "OBox Plus", "debit": "100M", "tarif": "47000", "delai": "48h" },
  { "offre": "Ofibre Plus", "debit": "100M", "tarif": "", "delai": "48h" },
  { "offre": "OBox Premium", "debit": "200M", "tarif": "75000", "delai": "24h" },
  { "offre": "Ofibre Premium", "debit": "200M", "tarif": "75000", "delai": "24h" },
  { "offre": "OBox Must", "debit": "300M", "tarif": "45000", "delai": "12h" },
  { "offre": "Fibre Pro  Plus 100M", "debit": "100M", "tarif": "", "delai": "48h" },
  { "offre": "Ofibre Pro 100M", "debit": "100M", "tarif": "", "delai": "48h" },
  { "offre": "Fibre Pro Premium 200M", "debit": "200M", "tarif": "", "delai": "24h" },
  { "offre": "Ofibre Pro 200M", "debit": "200M", "tarif": "", "delai": "24h" },
  { "offre": "Fibre Pro Must 300M", "debit": "300M", "tarif": "", "delai": "12h" },
  { "offre": "OFibre Pro 300M", "debit": "300M", "tarif": "", "delai": "12h" },
  { "offre": "OFIBRE Intense 400M", "debit": "400M", "tarif": "", "delai": "48h" },
{ "offre": "Ofibre Zen MAX 250M","debit":"400","tarif":"","delai":"48h"}
  ];

};
checkDelai (dateTime: any, delai:any) {
  let passDelai = "3"; // par defaut sans priorité 
  let remainDelai : string = '';

  let dateValues = dateTime.split(" ");
  let time = dateValues[1],
      date = dateValues[0];
  let d = date.split("/")[0],
      m = date.split("/")[1],
      y = date.split("/")[2];

  let lastDateObj = new Date(m + "/" + d + "/" + y + " " + time);
  let middleDateObj = new Date(m + "/" + d + "/" + y + " " + time);

  lastDateObj.setHours(lastDateObj.getHours() + parseInt(delai));
  middleDateObj.setHours(middleDateObj.getHours() + (parseInt(delai) / 2));

  let dateNow = new Date();

  // get total seconds between the times
  let delta = (lastDateObj.getTime() - dateNow.getTime()) / 1000;
  if (delta > 0) {
      // calculate (and subtract) whole hours
      var hours = Math.floor(delta / 3600);
      delta -= hours * 3600;

      // calculate (and subtract) whole minutes
      var minutes = Math.floor(delta / 60) % 60;
      delta -= minutes * 60;

      // what's left is seconds
      var seconds = Math.trunc(delta % 60);

      remainDelai = hours + "h " + minutes + "mn " + seconds + "s";
  } else {
     remainDelai = "00h " + "00mn " + "00s";
  }

  if (dateNow <= middleDateObj) {
      passDelai = "2"; // delai ok 
  } else if (dateNow <= lastDateObj) {
      passDelai = "1"; // delai middle 
  } else {
      passDelai = "0"; // delai depassé 
  }
  return passDelai + "/" + remainDelai;
};

sortElementByDelai = function (datas:any) {
let compare = function (a:any, b:any) {
    const delaiA = parseInt(a.variables.delai);
    const delaiB = parseInt(b.variables.delai);
    const passDelaiA = parseInt(a.delai);
    const passDelaiB = parseInt(b.delai);

    let comparison = 0;
    if (passDelaiA > passDelaiB) {
        comparison = 1; // B avant A 
    } else if (passDelaiA < passDelaiB) {
        comparison = -1; // A avant B 
    } else if (passDelaiA == passDelaiB) {
        if (delaiA > delaiB) {
            comparison = 1; // B avant A 
        } else if (delaiA < delaiB) {
            comparison = -1; // A avant B 
        }
    }
    return comparison;
};

datas.sort(compare);
return datas;
};
}
