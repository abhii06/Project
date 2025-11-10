import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  Chip,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { format } from "date-fns";

const columns = [
  { field: "name", headerName: "Name", width: 150 },
  { field: "phone", headerName: "Phone", width: 150 },
  { field: "destination", headerName: "Destination", width: 160 },
  {
    field: "couponCode",
    headerName: "Coupon",
    width: 130,
    renderCell: (params) => (
      <Chip label={params.value || "—"} color="primary" size="small" />
    ),
  },
  {
    field: "discount",
    headerName: "Discount %",
    width: 110,
    renderCell: (params) => (
      <Typography color="success.main" fontWeight="bold">
        {params.value || "—"}
      </Typography>
    ),
  },
  {
    field: "createdAt",
    headerName: "Booked On",
    width: 220,
    renderCell: (params) => {
      const date = params.row?.createdAt;
      if (!date) return "—";
      try {
        return format(new Date(date), "dd MMM yyyy, hh:mm a");
      } catch {
        return "—";
      }
    },
  },
];

export default function PassengerTable({ passengers = [] }) {
  const [searchText, setSearchText] = React.useState("");
  const [rows, setRows] = React.useState([]);

 
  React.useEffect(() => {
    const formattedRows = passengers.map((p) => {
      const plain = p.toObject ? p.toObject() : JSON.parse(JSON.stringify(p));
      return {
        id: plain._id,
        name: plain.name || "",
        phone: plain.phone || "",
        destination: plain.destination || "",
        couponCode: plain.couponCode || "",
        discount: plain.discount || "",
        createdAt: plain.createdAt || "",
      };
    });

    setRows(formattedRows);
  }, [passengers]);

 
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);

    if (!value) {
     
      const formattedRows = passengers.map((p) => {
        const plain = p.toObject ? p.toObject() : JSON.parse(JSON.stringify(p));
        return {
          id: plain._id,
          name: plain.name || "",
          phone: plain.phone || "",
          destination: plain.destination || "",
          couponCode: plain.couponCode || "",
          discount: plain.discount || "",
          createdAt: plain.createdAt || "",
        };
      });
      setRows(formattedRows);
      return;
    }

    const filtered = passengers
      .map((p) => (p.toObject ? p.toObject() : JSON.parse(JSON.stringify(p))))
      .filter((p) =>
        ["name", "phone", "destination", "couponCode", "discount"].some(
          (key) =>
            p[key] && p[key].toString().toLowerCase().includes(value)
        )
      )
      .map((p) => ({
        id: p._id,
        name: p.name,
        phone: p.phone,
        destination: p.destination,
        couponCode: p.couponCode,
        discount: p.discount,
        createdAt: p.createdAt,
      }));

    setRows(filtered);
  };

  return (
    <Box sx={{ height: 600, width: "100%", mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        Passenger Details
      </Typography>

      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search by name, phone, destination, coupon..."
        value={searchText}
        onChange={handleSearch}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
          sorting: { sortModel: [{ field: "createdAt", sort: "desc" }] },
        }}
        disableRowSelectionOnClick
        sx={{ bgcolor: "white" }}
      />
    </Box>
  );
}
