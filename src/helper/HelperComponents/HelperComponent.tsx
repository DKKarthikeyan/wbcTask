import { Dropdown } from "primereact/dropdown";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
  type Path,
  type PathValue,
  type UseFormClearErrors,
  type UseFormRegister,
  type UseFormSetError,
  type UseFormWatch,
} from "react-hook-form";
import type { dropdown } from "../../Type/Register/dropdown";
import "primereact/resources/themes/bootstrap4-light-blue/theme.css";
import { InputText } from "primereact/inputtext";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import "primeicons/primeicons.css";
import { useState } from "react";
import { FloatLabel } from "primereact/floatlabel";
import { InputTextarea } from "primereact/inputtextarea";
import { Column } from "primereact/column";
import { DataTable, type DataTableValue } from "primereact/datatable";
import type { GridTableProps } from "../../Type/HelperComponents/gridTable";
import CustomLoaderModel from "../../shared/CustomLoaderModel";
import { Checkbox } from "primereact/checkbox";
import { MultiSelect } from "primereact/multiselect";
import { RadioButton } from "primereact/radiobutton";
import {
  AutoComplete,
  type AutoCompleteChangeEvent,
  type AutoCompleteCompleteEvent,
} from "primereact/autocomplete";
import { Calendar } from "primereact/calendar";
import {  handleCountryChange } from "../HelperFunction/Users/userFunction";

const RenderLabel = ({
  name,
  label,
  className,
  styles,
  isSpan = true,
}: {
  name: string;
  label: string;
  className?: string;
  styles?: object;
  isSpan?: boolean;
}) => {
  return (
    <label className={className} htmlFor={name} style={styles}>
      {label}
      {isSpan && <span className="star"> *</span>}
    </label>
  );
};

export const RenderButton = ({
  type="button",
  text,
  functionName,
  className,
  ...rest
}: {
  type?: "button" | "submit" | "reset";
  text: string;
  functionName?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button type={type} onClick={functionName} className={className} {...rest}>
      {text}
    </button>
  );
};

export const RenderButtonChildren = ({
  title,
  type = "button",
  children,
  functionName,
  className,
  ...rest
}: {
  title?: string;
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  functionName?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      title={title}
      type={type}
      onClick={functionName}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
};

export const RenderInput = ({
  type,
  placeholder,
  validation,
  error,
  ...rest
}: {
  type: string;
  placeholder?: string;
  validation?: object;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="errorValidation">
    <input type={type} placeholder={placeholder} {...validation} {...rest} />
    {error && <span style={{ color: "red", fontSize: 11 }}>{error}</span>}
  </div>
);

export const RenderLabelInput = ({
  label,
  name,
  type = "text",
  placeholder,
  validation,
  error,
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  validation?: object;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div style={{ marginBottom: "1rem" }}>
    <RenderLabel
      name={name}
      label={label}
      styles={{ display: "block", marginBottom: 4 }}
    />
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      {...validation}
      {...rest}
      style={{
        width: "100%",
        padding: 8,
        borderRadius: 4,
        border: "1px solid #ccc",
      }}
    />
    {error && <span style={{ color: "red", fontSize: 12 }}>{error}</span>}
  </div>
);

export const RenderLabelTextArea = ({
  label,
  name,
  placeholder,
  validation,
  error,
  ...rest
}: {
  label: string;
  name: string;
  placeholder?: string;
  validation?: object;
  error?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <div style={{ marginBottom: "1rem" }}>
    <RenderLabel
      name={name}
      label={label}
      styles={{ display: "block", marginBottom: 4 }}
    />
    <textarea
      id={name}
      name={name}
      placeholder={placeholder}
      {...validation}
      {...rest}
      style={{
        width: "100%",
        padding: 8,
        borderRadius: 4,
        border: "1px solid #ccc",
      }}
    />
    {error && <span className="text-red-600 text-xs">{error}</span>}
  </div>
);

// --------------------------------------Prime React---------------------

export const RenderFloatInputPrime = <T extends FieldValues>({
  isPassword = false,
  disabled = false,
  className,
  onKeyDown,
  errorClassName,
  isSpan = true,
  type = "text",
  label,
  name,
  register,
  watch,
  errors,
}: {
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  errorClassName?: string;
  className?: string;
  disabled?: boolean;
  isSpan?: boolean;
  type?: "text" | "password" | "date" | "number";
  isPassword?: boolean;
  label: string;
  name: FieldPath<T>;
  register: UseFormRegister<T>;
  watch: UseFormWatch<T>;
  errors?: string;
}) => {
  const [isEyeOpen, setIsEyeOpen] = useState<boolean>(true);
  return (
    <div className="login inputOuterBox">
      {isPassword ? (
        <FloatLabel>
          <IconField>
            <InputText
              onKeyDown={onKeyDown}
              type={isEyeOpen ? type : "password"}
              value={watch(name)}
              {...register(name)}
              className={errors ? "p-invalid" : "login dropdown"}
            />
            <InputIcon
              style={{ cursor: "pointer" }}
              onClick={() => setIsEyeOpen(!isEyeOpen)}
              className={isEyeOpen ? "pi pi-eye" : "pi pi-eye-slash"}
            />
          </IconField>
          <RenderLabel name={name} label={label} />
        </FloatLabel>
      ) : (
        <FloatLabel>
          <InputText
            onKeyDown={onKeyDown}
            disabled={disabled}
            type={type}
            value={watch(name)}
            {...register(name)}
            className={`${className} ${
              errors ? "p-invalid" : "login dropdown"
            }`}
          />
          <RenderLabel isSpan={isSpan} name={name} label={label} />
        </FloatLabel>
      )}
      {errors && <p className={`login error ${errorClassName}`}>{errors}</p>}
    </div>
  );
};

type RenderInputProps<T extends FieldValues> = {
  disabled?: boolean;
  errorClassName?: string;
  isConfirmPassword?: boolean;
  customDropdown?: boolean;
  setError?:UseFormSetError<T>;
  clearErrors?:UseFormClearErrors<T>;
  className?: string;
  country?:string;
  label: string;
  isSpan?: boolean;
  type?: "text" | "password" | "date";
  name: Path<T>;
  placeholder: string;
  register: UseFormRegister<T>;
  errors?: string;
  control: Control<T>;
  leadingDropdownName?: FieldPath<T>;
  leadingDropdownOptions?: any[];
  leadingDropdownItemTemplate?: (item: any) => React.ReactNode;
  leadingDropdownValueTemplate?: (item?: any) => React.ReactNode;
  value?: any;
};

export const RenderInputPrime = <T extends Record<string, any>>({
  errorClassName,
  isConfirmPassword = false,
  disabled = false,
  label,
  setError,
  country="",
  clearErrors,
  className,
  isSpan,
  type = "text",
  name,
  placeholder,
  register,
  errors,
  control,
  // inline dropdown support
  leadingDropdownOptions,
  leadingDropdownItemTemplate,
  leadingDropdownValueTemplate,
}: RenderInputProps<T>) => {
  const [isEyeOpen, setIsEyeOpen] = useState(false);
  const [countryDropdown, setCountryDropdown] = useState();

  return (
    <div className="register inputTextOuterBox outerBox">
      <RenderLabel
        isSpan={isSpan}
        name={name}
        label={label}
        className="register label"
      />

      <div className="register inputTextInnerBox innerBox">
        {leadingDropdownOptions && (
          <Dropdown
            value={countryDropdown? countryDropdown:country}
            options={leadingDropdownOptions}
            onChange={(e) => {setCountryDropdown(e.target.value);
              handleCountryChange(country,e.target.value,name,setError,clearErrors);
            }}
            itemTemplate={leadingDropdownItemTemplate as any}
            valueTemplate={leadingDropdownValueTemplate as any}
            className="customDropdown"
            panelClassName="w-56"
            placeholder="Select"
          />
        )}
        {isConfirmPassword ? (
          <>
            <IconField>
              <InputText
                type={isEyeOpen ? type : "password"}
                {...register(name)}
                placeholder={placeholder}
                className={errors ? "p-invalid" : "register dropdown"}
              />
              <InputIcon
                style={{ cursor: "pointer" }}
                onClick={() => setIsEyeOpen(!isEyeOpen)}
                className={isEyeOpen ? "pi pi-eye" : "pi pi-eye-slash"}
              />
            </IconField>

            {errors && (
              <p className={`register error ${errorClassName}`}>{errors}</p>
            )}
          </>
        ) : (
          <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <>
                <InputText
                  disabled={disabled}
                  type={type}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={placeholder}
                  className={`${className} ${
                    errors ? "p-invalid" : "register dropdown"
                  }`}
                />
           
                {fieldState.error && (
                  <p className={`register error ${errorClassName}`}>
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        )}
      </div>
    </div>
  );
};

export const RenderInputTextAreaPrime = <T extends FieldValues>({
  label,
  name,
  placeholder,
  register,
  isSpan = true,
  errors,
  rows,
  cols,
}: {
  label: string;
  name: Path<T>;
  placeholder: string;
  isSpan?: boolean;
  register: UseFormRegister<T>;
  errors?: string;
  rows: number;
  cols: number;
}) => {
  return (
    <div className="register inputTextOuterBox outerBox">
      <RenderLabel
        name={name}
        isSpan={isSpan}
        label={label}
        className="register label"
      />
      <div className="register inputTextInnerBox innerBox">
        <InputTextarea
          {...register(name)}
          rows={rows}
          cols={cols}
          placeholder={placeholder}
          className={errors ? "p-invalid" : ""}
        />
        {errors && (
          <p className="register error text-red-600 text-xs">{errors}</p>
        )}
      </div>
    </div>
  );
};

// export const RenderInputMaskPrime = <T extends FieldValues>({
//   label,
//   name,
//   control,
//   mask,
//   placeholder,
//   disabled = false,
//   className,
//   errors,
//   isSpan = true,
//   isUpper = false,
// }: {
//   label: string;
//   name: Path<T>;
//   control: Control<T>;
//   mask: string;
//   placeholder?: string;
//   disabled?: boolean;
//   className?: string;
//   errors?: string;
//   isSpan?: boolean;
//   isUpper?: boolean;
// }) => {
//   return (
//     <div className="register inputTextOuterBox outerBox">
//       <RenderLabel
//         name={name}
//         isSpan={isSpan}
//         label={label}
//         className="register label"
//       />

//       <div className="register inputTextInnerBox innerBox">
//         <Controller
//           name={name}
//           control={control}
//           render={({ field, fieldState }) => (
//             <>
//               <InputMask
//                 id={name}
//                 mask={mask}
//                 placeholder={placeholder}
//                 disabled={disabled}
//                 onChange={(e) => {
//                   let value = e.target.value || "";
//                   if (isUpper) value = value.toUpperCase();
//                   console.log("value is :", value);
//                   field.onChange(value);
//                 }}
//                 className={`p-inputtext p-component ${className} ${
//                   errors ? "p-invalid" : ""
//                 }`}
//               />
//               {fieldState.error && (
//                 <p className={`register error text-xs text-red-600`}>
//                   {fieldState.error.message}
//                 </p>
//               )}
//             </>
//           )}
//         />
//       </div>
//     </div>
//   );
// };
export const RenderCalendarPrime = <T extends FieldValues>({
  label,
  name,
  control,
  errors,
  disabled = false,
  placeholder,
  showIcon = true,
  dateFormat = "dd/mm/yy",

}: {
  label: string;
  name: Path<T>;
  disabled?: boolean;
  control: Control<T>;
  errors?: string;
  placeholder?: string;
  showIcon?: boolean;
  dateFormat?: string;

}) => {
  return (
    <div className="register inputTextOuterBox outerBox">
      <RenderLabel
        name={name}
        isSpan={!disabled}
        label={label}
        className="register label"
      />
      <div className="register inputTextInnerBox innerBox">
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Calendar
              id={name}
              disabled={disabled}
              value={field.value}
              onChange={(e) => field.onChange(e.value)}
              showIcon={showIcon}
              dateFormat={dateFormat}
              placeholder={placeholder}
              className={`w-full ${errors ? "p-invalid" : ""}`}
            />
          )}
        />
        {disabled && <p className="text-xs pl-1 pt-1">Please choose Employment Status to proceed</p>}
        {errors && <p className=" text-red-600 text-xs ps-1 pt-1">{errors} </p>}
      </div>
    </div>
  );
};

export const RenderCheckBox = <T extends FieldValues>({
  label,
  name,
  disabled = false,
  control,
  errors,
}: {
  label: string;
  disabled?: boolean;
  name: FieldPath<T>;
  control: Control<T>;
  errors?: string;
}) => {
  return (
    <div className="checkBox">
      <Controller
        control={control}
        name={name}
        defaultValue={false as PathValue<T, FieldPath<T>>}
        render={({ field }) => (
          <Checkbox
            inputId={name}
            disabled={disabled}
            checked={field.value}
            onChange={(e) => field.onChange(e.checked)}
          />
        )}
      />
      <span className="rememberMe"> {label}</span>
      {errors && (
        <p className="text-sm text-red-600 pt-1">
          {(errors as string) ?? "You must agree to continue"}
        </p>
      )}
    </div>
  );
};

export const RenderLabelDropDownInputPrime = <T extends FieldValues>({
  label,
  errorClassName,
  className,
  name,
  isFilter = false,
  control,
  options,
  placeholder,
}: {
  label: string;
  errorClassName?: string;
  className?: string;
  name: FieldPath<T>;
  isFilter?: boolean;
  control: Control<T>;
  options?: dropdown[];
  placeholder?: string;
  error?: string;
}) => {
  return (
    <div className="register dropdownOuterBox outerBox">
      <div className="register label">
        <RenderLabel name={name} label={label} />
      </div>
      <div className={`register dropdownInnerBox innerBox`}>
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState }) => (
            <>
              <Dropdown
                value={field.value}
                filter={isFilter}
                onChange={(e) => field.onChange(e.value)}
                options={options}
                placeholder={placeholder}
                className={`${className} ${
                  fieldState.invalid ? "p-invalid" : "register dropdown"
                }`}
              />
              {fieldState.error && (
                <p className={`register error ${errorClassName}`}>
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      </div>
    </div>
  );
};

export const RenderLabelRadioInputPrime = <T extends FieldValues>({
  header,
  name,
  control,
  options,
  isRequired = false,
  className,
}: {
  header: string;
  name: FieldPath<T>;
  control: Control<T>;
  options: ReadonlyArray<{ value: string; key: string }>;
  isRequired?: boolean;
  className?: string;
}) => {
  return (
    <div className="register radioGroupOuterBox outerBox">
      <div>
        {header} {isRequired && <span className="text-red-500">*</span>} :
      </div>

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <>
            <div className="flex gap-2 mt-1">
              {options.map((option, index: number) => (
                <div key={index} className="flex gap-1">
                  <RadioButton
                    inputId={option.key}
                    value={option.value}
                    onChange={(e) => field.onChange(e.value)}
                    checked={field.value === option.value}
                    className={`${className} ${
                      fieldState.invalid ? "p-invalid" : "register dropdown"
                    }`}
                  />
                  <RenderLabel
                    isSpan={false}
                    name={option.key}
                    label={option.value}
                  />
                </div>
              ))}
            </div>

            {fieldState.error && (
              <p className="register error text-red-600 text-xs pt-1 ps-1">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
};

export const RenderAutoCompletePrime = <T extends FieldValues>({
  inputId,
  label,
  errorClassName,
  disabled = false,
  className,
  isSpan = true,
  name,
  control,
  placeholder,
  suggestions,
  completeMethod,
  itemTemplate,
}: {
  inputId: string;
  label: string;
  isSpan?: boolean;
  disabled?: boolean;
  errorClassName?: string;
  className?: string;
  name: FieldPath<T>;
  control: Control<T>;
  placeholder?: string;
  suggestions: any[];
  completeMethod: (e: AutoCompleteCompleteEvent) => void;
  itemTemplate?: (item: any) => React.ReactNode;
  fieldKey?: string;
}) => {
  return (
    <div className="register dropdownOuterBox outerBox">
      <div className="register label">
        <RenderLabel isSpan={isSpan} name={inputId} label={label} />
      </div>
      <div className="register dropdownInnerBox innerBox">
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState }) => (
            <>
              <AutoComplete
                id={inputId}
                disabled={disabled}
                emptyMessage="No records found"
                value={field.value}
                suggestions={suggestions}
                completeMethod={completeMethod}
                forceSelection={false}
                onChange={(e: AutoCompleteChangeEvent) =>
                  field.onChange(e.value)
                }
                placeholder={placeholder}
                className={`${className} ${
                  fieldState.invalid ? "p-invalid" : "register dropdown"
                }`}
                itemTemplate={itemTemplate}
              />
              {fieldState.error && (
                <p
                  className={`register error text-red-600 text-sm ${errorClassName}`}
                >
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      </div>
    </div>
  );
};

export const RenderLabelMultiSelectInputPrime = <T extends FieldValues>({
  label,
  errorClassName,
  className,
  name,
  isFilter = false,
  customInput = false,
  control,
  options,
  placeholder,
  isSpan = true,
}: {
  label: string;
  errorClassName?: string;
  className?: string;
  name: FieldPath<T>;
  control: Control<T>;
  isFilter?: boolean;
  options: dropdown[];
  placeholder?: string;
  customInput?: boolean;
  error?: string;
  isSpan?: boolean;
}) => {
  return (
    <div className="register dropdownOuterBox outerBox">
      <div className="register label">
        <RenderLabel isSpan={isSpan} name={name} label={label} />
      </div>
      <div className={`register dropdownInnerBox innerBox`}>
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState }) => {
            const handleCustomInput = (
              e: React.KeyboardEvent<HTMLInputElement>
            ) => {
              if (e.key === "Enter") {
                e.preventDefault();
                const value = (e.target as HTMLInputElement).value.trim();

                if (value && !field.value?.includes(value)) {
                  field.onChange([...(field.value || []), value]);
                  (e.target as HTMLInputElement).value = ""; // clear input
                }
              }
            };
            return (
              <>
                <MultiSelect
                  display="chip"
                  value={field.value}
                  filter={isFilter}
                  onChange={(e) => field.onChange(e.value)}
                  options={options}
                  placeholder={placeholder}
                  className={`${className} ${
                    fieldState.invalid ? "p-invalid" : "register dropdown"
                  } ${customInput ? "pl-60" : ""}`}
                />
                {customInput && (
                  <input
                    type="text"
                    placeholder="Enter your hobby"
                    className="bg-amber-200 customInputField"
                    onKeyDown={handleCustomInput}
                  />
                )}

                {fieldState.error && (
                  <p className={`register error ${errorClassName}`}>
                    {fieldState.error.message}
                  </p>
                )}
              </>
            );
          }}
        />
      </div>
    </div>
  );
};

export function GridTable<T extends DataTableValue>({
  refdt,
  selectedItems,
  onSelectionChange,
  data,
  columns,
  filters,
  entries,
  isTableLoading,
  totalRecords = 0,
  globalFilterFields,
  searchTerm,
  onSort,
  headerSelectCheckBox = true,
  emptyMessage,
  scrollable = true,
  scrollHeight = "300px",
  onRowClick,
  paginator = true,
  rows = 10,
  rowsPerPageOptions = [5, 10, 25, 50],
  sortField,
  sortOrder,
  className,
  onPageChange,
  onFilter,
  lazy = false,
  first = 0,
}: GridTableProps<T>) {
  return (
    <DataTable
      ref={refdt}
      stripedRows
      value={data}
      paginator={paginator}
      rows={rows}
      rowsPerPageOptions={rowsPerPageOptions}
      tableStyle={{ minWidth: "50rem" }}
      filters={filters}
      removableSort
      globalFilterFields={globalFilterFields as string[]}
      sortField={sortField as string}
      sortOrder={sortOrder}
      selection={selectedItems}
      onSelectionChange={onSelectionChange}
      selectionMode="checkbox"
      dataKey="id"
      lazy={lazy}
      first={first}
      totalRecords={totalRecords}
      onPage={onPageChange}
      onFilter={onFilter}
      onSort={onSort}
      emptyMessage={
        isTableLoading ? (
          <CustomLoaderModel />
        ) : (
          emptyMessage ?? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No records found
              </h3>
              <p className="text-gray-500">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "No data available"}
              </p>
            </div>
          )
        )
      }
      scrollable={scrollable}
      scrollHeight={scrollHeight}
      onRowClick={onRowClick}
      rowClassName={() => "gridTableRow"}
      sortIcon={null}
      className={className}
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
      currentPageReportTemplate={`Showing {first} to {last} of ${totalRecords} ${entries}`}
    >
      {headerSelectCheckBox && (
        <Column
          frozen
          selectionMode="multiple"
          headerStyle={{ width: "3rem" }}
        />
      )}

      {columns.map(
        (
          {
            field,
            header,
            sortable,
            filter,
            filterPlaceholder,
            isFrozen = false,
            body,
            filterElement,
            filterField,
            dataType,
            style,
            headerClassName,
            columnClassName,
          },
          index
        ) => (
          <Column
            key={index}
            field={field as string}
            header={header}
            sortable={sortable}
            filter={filter}
            filterPlaceholder={filterPlaceholder}
            body={body}
            filterElement={filterElement}
            filterField={filterField as string}
            dataType={dataType}
            style={style}
            frozen={isFrozen}
            headerClassName={headerClassName}
            filterMatchMode="contains"
            className={columnClassName}
          />
        )
      )}
    </DataTable>
  );
}
