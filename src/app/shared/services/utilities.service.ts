import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import {
  NgbDateParserFormatter,
  NgbDateStruct,
} from '@ng-bootstrap/ng-bootstrap';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root',
})
export class Utilities {
  constructor() {}

  /** function for order array with other array */
  orderArray(array: any[], orderArray: any[], ) {
    const newArray: any[] = [];
    for (const item of orderArray) {
      const x = array.find((element) => element.key === item.key);
      if(x) {
        newArray.push(x);
      }
    }
    return newArray;
  }
  



  /** generic conditionnal formcontrol validator
   * @param predicate : function to validate
   * @param validator : validator to apply
   * @returns validator function
   */
  conditionalValidator({
    predicate,
    validator,
  }: {
    predicate: Function;
    validator: ValidatorFn;
  }): ValidatorFn {
    return (formControl) => {
      if (!formControl.parent) {
        return null;
      }
      if (predicate()) {
        return validator(formControl);
      }
      return null;
    };
  }

  /** move one element in any position of array
   * @param array: any[]
   * @param item: any
   * @param position: number
   * @returns any[]
   */
  moveElementInArray(array: any[], item: any, position: number): any[] {
    const index = array.indexOf(item);
    if (index > -1 && index !== position) {
      array.splice(index, 1);
      array.splice(position, 0, item);
    }
    return array;
  }

  /** split name with 3 value */
  splitName(value: string): string {
    if (value) {
      const strArray = value.trim().split(' ');
      if (strArray && (strArray.length === 1 || strArray.length === 2)) {
        return value;
      } else if (strArray && strArray.length > 2) {
        return strArray.pop() + ' ' + strArray[0] + ' ' + strArray[1];
      }
      return value;
    } else {
      return "";
    }
  }

  /** remove common element in two array
   * @param baseArray array to filter
   * @param refArray ref array
   * @returns array without common element
   */
  removeCommonElement(baseArray: any[], refArray: any[]): any[] {
    return baseArray.filter((item) => {
      return refArray.indexOf(item) === -1;
    });
  }

  /** search in object list
   * @param list list of object
   * @param searchKey list of keys to search in
   * @param searchValue value to search
   * @param strictMode boolean to search in strict mode
   * @returns list of object found
   */
  searchInObjectList(
    list: any[],
    searchKey: string[],
    searchValue: string,
    strictMode: boolean = false
  ): any[] {
    return list.filter((obj) => {
      return searchKey.some((key) =>
        !strictMode
          ? obj[key]
              .toString()
              .toLowerCase()
              .includes(searchValue.toLowerCase())
          : obj[key].toString().toLowerCase() === searchValue.toLowerCase()
      );
    });
  }

  /** check if value or object is null or undefined or empty
   * @param value value to check
   * @returns boolean "true" if value is null or undefined or empty
   */
  isNullOrEmpty(value: any): boolean {
    if (value && typeof value === 'object') {
      return Object.entries(value).length === 0 && value.constructor === Object;
    } else {
      return (
        value === null ||
        value === '' ||
        value === undefined ||
        value.length === 0
      );
    }
  }

  /** format date to dd/mm/yyyy */
  formatDateToDDMMYYYY(date: any) {
    let d = '';
    if (date) {
      d = date.day + '/' + date.month + '/' + date.year;
    }
    return d;
  }

  /** format date from 2021-04-30T06:55:00+00:00 to format defined */
  formatDateTime(date: string, inputDatetimeFormat: string): string {
    if (!this.isNullOrEmpty(date) && !this.isNullOrEmpty(inputDatetimeFormat)) {
      return formatDate(date.toString(), inputDatetimeFormat, 'fr-FR');
    } else {
      return '';
    }
  }

  /** array of string to array of object */
  arrayOfStringsToArrayOfObjects(arr: any[]) {
    const newArray: { label: any; value: any }[] = [];
    arr.forEach((element) => {
      newArray.push({
        label: element,
        value: element,
      });
    });
    return newArray;
  }

  /** array of object to array of string */
  arrayOfObjectToArrayOfStrings(obj: []) {
    const newArray: never[] = [];
    obj.forEach((element) => {
      newArray.push(element['value']);
    });
    return newArray;
  }

  /** convert string to number only if string */
  checkAndParseToNumberIfString(str: string) {
    if (typeof str === 'string') {
      return this.stringToNumber(str);
    } else {
      return str;
    }
  }

  /** convert string to number */
  stringToNumber(str: string) {
    return +str;
  }

  /** validation email */
  emailValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const regex = new RegExp(
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
      if (regex.test(control.value)) {
        return null;
      } else {
        return { emailError: true };
      }
    };
  }

  /** IP Validators */
  adressIPValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const regex = new RegExp(
        /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
      );
      if (regex.test(control.value)) {
        return null;
      } else {
        return { ipError: true };
      }
    };
  }

  /** ouvrir un lien in new tab */
  openLinkInNewTab(link: string) {
    let url = '';
    if (!/^http[s]?:\/\//.test(link)) {
      url += 'http://';
    }
    url += link;
    window.open(url, '_blank');
  }

  /** check if object is empty */
  isObjectEmpty(obj: ArrayLike<unknown> | { [s: string]: unknown }) {
    return Object.entries(obj).length === 0 && obj.constructor === Object;
  }

  /** reverse string */
  reverseString(texteValue : any) {
    return texteValue.split('').reverse().join('');
  }

  /** capitalize string */
  capitalize(value: string) {
    return value.charAt(0).toUpperCase() + value.toLocaleLowerCase().slice(1);
  }

  /** for slepping in code */
  sleep(ms :any) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /** Encode B64 */
  base64Encode(str: string): string {
    return btoa(str);
  }

  /** Decode B64 */
  base64Decode(str: string): string {
    return atob(str);
  }

  /** encode */
  encode(str: string, iteration: number) {
    let i = 0;
    let response = '';
    while (i < iteration) {
      response = this.base64Encode(str);
      str = response;
      i++;
    }
    return response;
  }

  /** decode */
  decode(str: string) {
    let response = this.base64Decode(str);
    return this.base64Decode(this.base64Decode(response));
  }

  /** encrypt */
  encrypt = function (msg: string, iteration: number) {
    const keySize = 128;
    const iterations = 100;

    const salt = CryptoJS.lib.WordArray.random(128 / 8);
    const iv = CryptoJS.lib.WordArray.random(128 / 8);
    const secret = CryptoJS.lib.WordArray.random(128 / 8);

    const key = CryptoJS.PBKDF2(secret.toString(), salt, {
      keySize: keySize / 32,
      iterations: iterations,
    });

    const encrypted = CryptoJS.AES.encrypt(msg, key, {
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC,
    });

    const transitmessage =
      salt.toString() +
      iv.toString() +
      secret.toString() +
      iteration.toString() +
      encrypted.toString();
    return transitmessage;
  };

  /** constante copyright date */
  getCopyrightYear(year: string) {
    const currentYear = new Date().getFullYear().toString();
    return currentYear == year ? year : `${year} - ${currentYear}`;
  }
}

// Formater datepicker to dd/mm/yyyy
@Injectable()
export class NgbDateCustomParserFormatter extends NgbDateParserFormatter {
  parse(value: string) {
    let d: any = null;
    if (value) {
      const dateParts = value.trim().split('-');
      if (dateParts.length === 1 && typeof dateParts[0] === 'number') {
        d = { day: parseInt(dateParts[0]), month: null, year: null };
      } else if (
        dateParts.length === 2 &&
        typeof dateParts[0] === 'number' &&
        typeof dateParts[1] === 'number'
      ) {
        d = {
          day: parseInt(dateParts[0]),
          month: parseInt(dateParts[1]),
          year: null,
        };
      } else if (
        dateParts.length === 3 &&
        typeof dateParts[0] === 'number' &&
        typeof dateParts[1] === 'number' &&
        typeof dateParts[2] === 'number'
      ) {
        d = {
          day: parseInt(dateParts[0]),
          month: parseInt(dateParts[1]),
          year: parseInt(dateParts[2]),
        };
      }
    }
    if (d) {
      d = this.format(d);
    } // format date
    return d;
  }

  format(date: NgbDateStruct): string {
    return date
      ? `${
          typeof date.day === 'number'
            ? date.day.toString().padStart(2, '0')
            : ''
        }/${
          typeof date.month === 'number'
            ? date.month.toString().padStart(2, '0')
            : ''
        }/${date.year}`
      : '';
  }
}
