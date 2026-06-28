"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Box, Card, Typography } from "@mui/material";

import { formConfig } from "@/data/formConfig";
import FieldRenderer from "./FieldRenderer";

export default function DynamicForm() {
  const formFields = formConfig.data as any[];

  const defaultValues = Object.fromEntries(
    formFields.map((field) => [field.name, field.defaultValue ?? ""]),
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues,
  });

  const [savedData, setSavedData] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("formDataList");

    if (data) {
      setSavedData(JSON.parse(data));
    }
  }, []);

  const onSubmit = (data: any) => {
    const existing = JSON.parse(localStorage.getItem("formDataList") || "[]");

    const updated = [...existing, data];

    localStorage.setItem("formDataList", JSON.stringify(updated));

    setSavedData(updated);

    reset(defaultValues);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        py: 6,
        px: 2,
        gap: 4,
      }}
    >
      <Card
        sx={{
          width: {
            xs: "100%",
            sm: 600,
          },
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: 600 }}
        >
          Dynamic Form Builder
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          {formFields.map((field) => (
            <Box key={field.id} sx={{ mb: 3 }}>
              <FieldRenderer
                field={field}
                register={register}
                errors={errors}
              />
            </Box>
          ))}

          <Button type="submit" variant="contained" fullWidth>
            Submit
          </Button>
        </form>
      </Card>

      {savedData.length > 0 && (
        <Card
          sx={{
            width: {
              xs: "100%",
              sm: 500,
            },
            p: 3,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Submitted Data
          </Typography>

          {savedData.map((item, index) => (
            <Card key={index} variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="body1">
                <strong>Name:</strong> {item["Full Name"]}
              </Typography>

              <Typography variant="body1">
                <strong>Email:</strong> {item.Email}
              </Typography>

              <Typography variant="body1">
                <strong>Gender:</strong> {item.Gender}
              </Typography>

              <Typography variant="body1">
                <strong>Love React?:</strong> {item["Love React?"]}
              </Typography>
            </Card>
          ))}
        </Card>
      )}
    </Box>
  );
}
