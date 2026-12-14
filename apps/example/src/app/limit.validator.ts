import { FormControl } from '@angular/forms';

export class LimitValidator {
  static Limit(limit: number) {
    return (control: FormControl): { [key: string]: any } | null => {
      let val = Number(control.value);
      if (!Number.isNaN(val) && val > limit) {
        return { limit: { limit: limit, actual: val } };
      }
      return null;
    };
  }
}
