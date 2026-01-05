import { Box, Paper, SxProps, Theme } from "@mui/material";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import React from "react";

interface Props {
  rows: any[];
  columns: GridColDef[];
  loading?: boolean;
  containerStyles?: SxProps<Theme>;
}

function DataTable(props: Props) {
  return (
    <Box
      component={Paper}
      sx={{
        minHeight: "500px",
        height: "80vh",
        width: "100%",
        maxWidth: 1200,
        "-webkit-overflow-scrolling": "touch",
        "will-change": "transform, opacity",
        "touch-action": "none",
        ...props.containerStyles,
      }}
    >
      <DataGrid
        rows={props.rows.map((item, index) => ({
          ...item,
          id: item?.id || index + 1,
        }))}
        columns={props.columns}
        loading={props.loading}
        rowBufferPx={150}
        columnBufferPx={150}
        showCellVerticalBorder
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 50,
            },
          },
        }}
        pageSizeOptions={[50, 100, 200]}
        slots={{ toolbar: GridToolbar }}
        disableRowSelectionOnClick
        disableColumnMenu
        slotProps={{
          loadingOverlay: {
            variant: "linear-progress",
            noRowsVariant: "skeleton",
          },
        }}
        sx={{
          "& .MuiDataGrid-root": {
            transition: "none !important",
          },
          "& .MuiDataGrid-columnHeaders": {
            position: "sticky",
            top: 0,
            zIndex: 10,
          },
        }}
      />
    </Box>
  );
}

export default DataTable;
