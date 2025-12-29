"use client";

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Grid,
  Card,
  CardHeader,
  Typography,
  CardContent,
  InputAdornment,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Box,
  Chip,
  FormHelperText,
  Switch,
  FormControlLabel,
} from "@mui/material";
import {
  useAddMembershipsMutation,
  useUpdateMembershipMutation,
} from "@/lib/store/slices/apiSlice";
import { useSearchParams } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import { membershipItem } from "@/lib/store/slices/types";

const Screens = [
  { label: "Stock Screener Screen", value: "isStockScreenerScreen" },
  { label: "Market Snapshot Screen", value: "isMarketSnapshotScreen" },
  { label: "Market Pre-open Screen", value: "isMarketPreOpenScreen" },
  { label: "Market Derivatives Screen", value: "isMarketDerivativeScreen" },
  { label: "Market Deals Screen", value: "isMarketDealScreen" },
  { label: "Learning Center Screen", value: "isLearningCenterScreen" },
];
interface MembershipFormValues {
  name: membershipItem["name"];
  description: membershipItem["description"];
  price: membershipItem["price"];
  credits: membershipItem["credits"];
  duration: membershipItem["duration"];
  features: membershipItem["features"]; // For simplicity, treating it as a comma-separated string
  totalPrice: number;
  permissions: membershipItem["permissions"];
  isActive: membershipItem["isActive"] | undefined;
  isFreePlan: membershipItem["isFreePlan"] | undefined;
  isDefaultPlan: membershipItem["isDefaultPlan"] | undefined;
  isSpecialUserAccessPlan:
    | membershipItem["isSpecialUserAccessPlan"]
    | undefined;
}

const initialValues: MembershipFormValues = {
  name: "",
  description: "",
  price: 0,
  credits: 0,
  duration: {
    value: 0,
    unit: "months",
  },
  features: [],
  totalPrice: 0,
  permissions: {
    isLearningCenterScreen: true,
    isMarketDealScreen: false,
    isMarketDerivativeScreen: false,
    isMarketPreOpenScreen: false,
    isMarketSnapshotScreen: false,
    isStockScreenerScreen: false,
  },
  isActive: true,
  isDefaultPlan: false,
  isFreePlan: false,
  isSpecialUserAccessPlan: false,
};

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  description: Yup.string().required("Description is required"),
  price: Yup.number()
    .required("Price is required")
    .min(1, "Price must be positive"),
  credits: Yup.number().optional().min(0, "credits must be positive"),
  duration: Yup.object({
    value: Yup.number()
      .required("Duration value is required")
      .min(1, "Duration must be at least 1 day"),
    unit: Yup.string().required("Duration unit is required"),
  }),
  features: Yup.array()
    .required("Features are required")
    .min(1, "Atleast one feature should be added"),
});

const MembershipForm: React.FC = () => {
  const [isUpdate, setIsUpdate] = useState(false);
  const [screenPermissions, setScreenPermissions] = useState<any>([]);
  const searchParams = useSearchParams();
  const memberships = useAppSelector((state) => state.content.memberships.data);
  const [addMembershipAPI, addMembershipOptions] = useAddMembershipsMutation();
  const [patchMembershipAPI, patchMembershipOptions] =
    useUpdateMembershipMutation();

  const handleAddSubmit: (values: object) => void = async (values) => {
    try {
      const response = await addMembershipAPI(values).unwrap();
      if (response.success) {
        formik.resetForm();
        setScreenPermissions([]);
      }
    } catch (error) {
      console.log("Error in try catch:", error);
    } finally {
      addMembershipOptions.reset();
    }
  };

  const handlePatchSubmit: (data: object) => void = async (data) => {
    try {
      const id = searchParams.get("id");
      const response = await patchMembershipAPI({ id, data }).unwrap();
      if (response.success) {
        formik.resetForm();
        setScreenPermissions([]);
      }
    } catch (error) {
      console.log("Error in try catch:", error);
    } finally {
      addMembershipOptions.reset();
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (params) => {
      const values = {
        ...params,
        // isDefaultPlan: false,
        // isFreePlan: false,
        // isSpecialUserAccessPlan: false,
        totalPrice: undefined,
      };

      if (isUpdate) {
        handlePatchSubmit(values);
      } else {
        delete values.isActive;
        handleAddSubmit(values);
      }
    },
  });

  useEffect(() => {
    const id = searchParams.get("id");
    const update = searchParams.get("update");
    if (id && update) {
      const membership = memberships.find(
        (membership) => membership._id === id
      );
      setIsUpdate(true);
      if (membership) {
        setTimeout(() => {
          formik.setValues({
            name: membership.name,
            description: membership.description,
            price: membership.price,
            credits: membership.credits,
            duration: membership.duration,
            features: membership.features,
            totalPrice: membership.price,
            permissions: membership.permissions,
            isActive: membership.isActive,
            isDefaultPlan: membership.isDefaultPlan,
            isFreePlan: membership.isFreePlan,
            isSpecialUserAccessPlan: membership.isSpecialUserAccessPlan,
          });

          const trueKeys = Object.keys(membership.permissions).filter(
            (key) => (membership.permissions as any)[key] == true
          );
          setScreenPermissions(trueKeys);
        }, 100);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card square>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight="bold">
            {isUpdate ? "Update Membership Plan" : "Add New Membership Plan"}
          </Typography>
        }
      />
      <CardContent>
        <form onSubmit={formik.handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Description"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                error={
                  formik.touched.description &&
                  Boolean(formik.errors.description)
                }
                helperText={
                  formik.touched.description && formik.errors.description
                }
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={formik.values.price}
                onChange={(e) => {
                  const { value } = e.target;
                  formik.setFieldValue("price", value);

                  const gst = parseInt(value) * 0.18;
                  const total = parseInt(value) + gst;
                  formik.setFieldValue("totalPrice", total);
                }}
                error={formik.touched.price && Boolean(formik.errors.price)}
                helperText={formik.touched.price && formik.errors.price}
                required
                variant="outlined"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CurrencyRupeeOutlinedIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Total Price Inc GST"
                name="totalPrice"
                type="number"
                value={formik.values.totalPrice}
                onChange={formik.handleChange}
                error={
                  formik.touched.totalPrice && Boolean(formik.errors.totalPrice)
                }
                helperText={
                  formik.touched.totalPrice && formik.errors.totalPrice
                }
                required
                variant="outlined"
                disabled
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CurrencyRupeeOutlinedIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Chat Credits"
                name="credits"
                type="number"
                value={formik.values.credits || null}
                onChange={(e) => {
                  const { value } = e.target;
                  formik.setFieldValue("credits", parseInt(value));
                }}
                error={formik.touched.credits && Boolean(formik.errors.credits)}
                helperText={formik.touched.credits && formik.errors.credits}
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6} xl={3}>
              <TextField
                fullWidth
                label="Duration Value"
                name="duration.value"
                type="number"
                value={formik.values.duration.value}
                onChange={(e) => {
                  const { value } = e.target;
                  formik.setFieldValue("duration.value", value);
                }}
                error={
                  formik.touched.duration?.value &&
                  Boolean(formik.touched.duration?.value)
                }
                helperText={
                  formik.touched.duration?.value &&
                  formik.touched.duration?.value
                }
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6} xl={3}>
              <TextField
                fullWidth
                label="Duration Unit"
                name="duration.unit"
                value={formik.values.duration.unit}
                onChange={(e) => {
                  const { value } = e.target;
                  formik.setFieldValue("duration.unit", value);
                }}
                error={
                  formik.touched.duration?.unit &&
                  Boolean(formik.errors.duration?.unit)
                }
                helperText={
                  formik.touched.duration?.unit && formik.errors.duration?.unit
                }
                required
                variant="outlined"
                select
              >
                {[
                  { label: "Seconds", value: "seconds" },
                  { label: "Minutes", value: "minutes" },
                  { label: "Hours", value: "hours" },
                  { label: "Days", value: "days" },
                  { label: "Months", value: "months" },
                  { label: "Years", value: "years" },
                ].map((item, index) => (
                  <MenuItem key={index} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Features (comma-separated)"
                name="features"
                value={formik.values.features.join(",")}
                onChange={(e) => {
                  const { value } = e.target;
                  formik.setFieldValue("features", value.split(","));
                }}
                error={Boolean(formik.errors.features)}
                helperText={
                  Boolean(formik.errors.features) &&
                  formik.errors.features?.toString()
                }
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl sx={{ width: "100%" }}>
                <InputLabel id="screen-permission">Screens</InputLabel>
                <Select
                  labelId="screen-permission"
                  id="permissions"
                  multiple
                  value={screenPermissions}
                  fullWidth
                  error={
                    formik.touched.permissions &&
                    Boolean(formik.errors.permissions)
                  }
                  onChange={(e) => {
                    const { value } = e.target;
                    if (Array.isArray(value)) {
                      value.forEach((screen: string) => {
                        formik.setFieldValue(`permissions[${screen}]`, true);
                      });
                    }
                    setScreenPermissions(value);
                  }}
                  input={
                    <OutlinedInput
                      id="select-multiple-chip"
                      fullWidth
                      label="Screens"
                    />
                  }
                  renderValue={(selected) => {
                    return (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {selected.map((value: any, index: number) => (
                          <Chip
                            key={index}
                            label={
                              Screens.find((item) => item.value === value)
                                ?.label
                            }
                          />
                        ))}
                      </Box>
                    );
                  }}
                >
                  {Screens.map((screen, index) => (
                    <MenuItem key={index} value={screen.value}>
                      {screen.label}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText error={screenPermissions.length === 0}>
                  {screenPermissions.length === 0 && "Screens required"}
                </FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControlLabel
                onChange={(_e, checked) => {
                  formik.setFieldValue("isDefaultPlan", checked);
                }}
                disabled={formik.isSubmitting}
                control={<Switch checked={formik.values.isDefaultPlan} />}
                label="Default Plan"
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControlLabel
                onChange={(_e, checked) => {
                  formik.setFieldValue("isFreePlan", checked);
                }}
                disabled={formik.isSubmitting}
                control={<Switch checked={formik.values.isFreePlan} />}
                label="Free Plan"
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControlLabel
                onChange={(_e, checked) => {
                  formik.setFieldValue("isSpecialUserAccessPlan", checked);
                }}
                disabled={formik.isSubmitting}
                control={
                  <Switch checked={formik.values.isSpecialUserAccessPlan} />
                }
                label="Special Users Plan"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                onChange={(_e, checked) => {
                  if (isUpdate) {
                    formik.setFieldValue("isActive", checked);
                  }
                }}
                disabled={!isUpdate}
                control={<Switch checked={formik.values.isActive} />}
                label="Active State"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                disabled={
                  addMembershipOptions.isLoading ||
                  patchMembershipOptions.isLoading
                }
                fullWidth
                variant="contained"
                color="primary"
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default MembershipForm;
