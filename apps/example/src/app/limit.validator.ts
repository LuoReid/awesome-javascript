import { AbstractControl, ValidatorFn } from '@angular/forms';

export class LimitValidator {
  static Limit(limit: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const val = Number(control.value);
      if (!Number.isNaN(val) && val > limit) {
        return { limit: { limit, actual: val } };
      }
      return null;
    };
  }
}
