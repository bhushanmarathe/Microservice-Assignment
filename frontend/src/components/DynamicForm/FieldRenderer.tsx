import {
  TextField,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormHelperText,
  FormLabel,
} from "@mui/material";

import { FormField } from "@/types/form";

export default function FieldRenderer({
  field,
  register,
  errors,
}: {
  field: FormField;
  register: any;
  errors: any;
}) {
  const errorMessage = errors?.[field.name]?.message;

  switch (field.fieldType) {
    case "TEXT":
      return (
        <TextField
          fullWidth
          label={field.name}
          defaultValue={field.defaultValue}
          error={!!errorMessage}
          helperText={errorMessage}
          {...register(field.name, {
            required: field.required ? "Required field" : false,

            pattern:
              field.name === "Email"
                ? {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email",
                  }
                : undefined,

            minLength: field.minLength
              ? {
                  value: field.minLength,
                  message: "Too short",
                }
              : undefined,

            maxLength: field.maxLength
              ? {
                  value: field.maxLength,
                  message: "Too long",
                }
              : undefined,
          })}
        />
      );

    case "LIST":
      return (
        <TextField
          select
          fullWidth
          label={field.name}
          defaultValue={field.defaultValue}
          error={!!errorMessage}
          helperText={errorMessage}
          {...register(field.name, {
            required: field.required ? "Required field" : false,
          })}
        >
          {field.options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      );

    case "RADIO":
      return (
        <FormControl error={!!errorMessage}>
          <FormLabel>{field.name}</FormLabel>

          <RadioGroup
            defaultValue={field.defaultValue}
            {...register(field.name, {
              required: field.required ? "Required field" : false,
            })}
          >
            {field.options?.map((option) => (
              <FormControlLabel
                key={option}
                value={option}
                control={<Radio />}
                label={option}
              />
            ))}
          </RadioGroup>

          <FormHelperText>{errorMessage}</FormHelperText>
        </FormControl>
      );

    default:
      return null;
  }
}
