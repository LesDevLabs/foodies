import clsx from 'clsx';
import { useFormikContext } from 'formik';
import { Icon } from '../../../../icon/icon';
import { AddRecipeFormValues, addRecipeInitialValues } from '../../../add-recipe-form.schema';
import buttonStyles from '../../shared/button.module.css';

const FIELDS = Object.keys(addRecipeInitialValues) as (keyof AddRecipeFormValues)[];

export function FormActions() {
  const { values, isSubmitting, resetForm } = useFormikContext<AddRecipeFormValues>();
  const canReset = FIELDS.some(
    (key) => JSON.stringify(values[key]) !== JSON.stringify(addRecipeInitialValues[key]),
  );

  return (
    <>
      <button
        type="button"
        className={clsx(buttonStyles.iconButton, canReset && buttonStyles.iconButtonActive)}
        onClick={() => resetForm({ values: addRecipeInitialValues })}
        aria-label="Reset form"
      >
        <Icon name="icon-trash" width={20} height={20} />
      </button>

      <button type="submit" className={buttonStyles.primary} disabled={isSubmitting}>
        {isSubmitting ? 'Publishing...' : 'Publish'}
      </button>
    </>
  );
}
