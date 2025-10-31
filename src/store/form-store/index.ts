import { create } from 'zustand/index';

import { IForm, IFormValues, TFieldValue } from './types';

const ensurePathExists = (obj: IFormValues, path: string, defaultValue: TFieldValue): boolean => {
  const keys = path.split('.');
  let current = obj;
  let allExist = true;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (i === keys.length - 1) {
      if (!(key in current)) {
        current[key] = defaultValue;
        allExist = false;
      }
    } else {
      if (!(key in current) || typeof current[key] !== 'object') {
        current[key] = {};
        allExist = false;
      }
      current = current[key] as IFormValues;
    }
  }

  return allExist;
};

function replaceValue(obj: Any, replaceWith: Any): Record<string, Any> {
  if (obj === null) return replaceWith;

  if (Array.isArray(obj)) {
    return obj.map((item) => replaceValue(item, replaceWith));
  }

  if (typeof obj === 'object') {
    const result: Any = {};
    for (const key in obj) {
      result[key] = replaceValue(obj[key], replaceWith);
    }
    return result;
  }

  return obj;
}

export const useFormStore = create<IForm>((set, get) => ({
  forms: [],
  fRegister: (form, refObject, field, value = null) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);

    if (index < 0) {
      const currForm = { name: form, state: { errors: {}, values: {}, touches: {} } };

      const isRegistered = ensurePathExists(currForm.state.values, field, value);
      if (isRegistered) return;

      set({ forms: [...forms, currForm] });
      refObject.current = { ...currForm.state.values };

      return;
    }

    const currForm = [...forms][index];

    const isRegistered = ensurePathExists(currForm.state.values, field, value);
    if (isRegistered) return;

    const newForms = [...forms];
    newForms[index] = currForm;

    set((v) => ({ ...v, forms: newForms }));
    refObject.current = { ...currForm.state.values };
  },
  setValue: (form, refObject, field, value) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return;

    const newValues = { ...forms[index].state.values };

    const keys = field.split('.');
    let current = newValues;
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      if (i === keys.length - 1 && key in current) {
        current[key] = value;
      } else if (key in current) {
        current[key] = { [keys[i + 1]]: null };
        current = current[key] as IFormValues;
      }
    }

    const newForms = [...forms];
    newForms[index] = {
      name: form,
      state: {
        ...forms[index].state,
        values: newValues
      }
    };
    set({ forms: newForms });
    refObject.current = newForms[index].state.values;
  },
  setError: (form, errors, field, error) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return;

    const currForm = forms[index];

    if (field && !errors) {
      const currErrors = { ...currForm.state.errors };
      let temp: Any = currErrors;
      const keys = field.split('.');

      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];

        if (i === keys.length - 1) {
          temp[key] = error;
        } else {
          temp[key] = { ...(temp[key] as object) };
          temp = temp[key];
        }
      }
      set((v) => {
        const f = [...v.forms];
        f[index] = {
          ...f[index],
          state: {
            ...f[index].state,
            errors: { ...f[index].state.errors, ...currErrors }
          }
        };
        return { ...v, forms: f };
      });
      return;
    }

    set((v) => {
      const f = [...v.forms];
      f[index] = {
        ...f[index],
        state: {
          ...f[index].state,
          errors: { ...f[index].state.errors, ...errors }
        }
      };
      return { ...v, forms: f };
    });
  },
  setTouched: (form, touches, field, touched) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return;

    if (field && !touches) {
      const currTouches = { ...forms[index].state.touches };
      let temp: Any = currTouches;
      const keys = field.split('.');

      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];

        if (i === keys.length - 1) {
          temp[key] = touched;
        } else {
          temp[key] = { ...(temp[key] as object) };
          temp = temp[key];
        }
      }
      set((v) => {
        const f = [...v.forms];
        f[index] = {
          ...f[index],
          state: {
            ...f[index].state,
            touches: { ...f[index].state.touches, ...currTouches }
          }
        };
        return { ...v, forms: f };
      });
      return;
    }

    if (!touches) return;
    set((v) => {
      const f = [...v.forms];
      const replaced = replaceValue(touches, true);
      f[index] = {
        ...f[index],
        state: {
          ...f[index].state,
          touches: { ...f[index].state.touches, ...replaced }
        }
      };
      return { ...v, forms: f };
    });
  },
  getValue: (form, field) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return null;

    const keys = field.split('.');
    let values: Any = { ...forms[index].state.values };
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      if (i === keys.length - 1) {
        return values?.[key];
      } else {
        values = values?.[key];
      }
    }
  },
  getError: (form, field) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return undefined;

    const keys = field.split('.');
    let errors: Any = { ...forms[index].state.errors };
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      if (i === keys.length - 1) {
        return errors?.[key];
      } else {
        errors = errors?.[key];
      }
    }
  },
  getTouched: (form, field) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return false;

    const keys = field.split('.');
    let touches: Any = { ...forms[index].state.touches };
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      if (i === keys.length - 1) {
        return touches?.[key];
      } else {
        touches = touches?.[key];
      }
    }
  },
  destroy: (form) => {
    const forms = get().forms;
    const index = forms.findIndex((v) => v?.name === form);
    if (index < 0) return false;

    const newForms = [...forms];
    delete newForms[index];
    set({ forms: newForms });
  }
}));
