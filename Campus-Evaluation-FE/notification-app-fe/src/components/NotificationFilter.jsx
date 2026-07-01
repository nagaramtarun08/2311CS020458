import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

export default function NotificationFilter({
  page,
  setPage,
  limit,
  setLimit,
  type,
  setType,
  refreshNotifications,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 4,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Typography variant="h6">
        Filters
      </Typography>

      <FormControl sx={{ minWidth: 180 }}>
        <InputLabel>Notification Type</InputLabel>

        <Select
          value={type}
          label="Notification Type"
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 120 }}>
        <InputLabel>Limit</InputLabel>

        <Select
          value={limit}
          label="Limit"
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>20</MenuItem>
          <MenuItem value={50}>50</MenuItem>
        </Select>
      </FormControl>

      <Button
        variant="outlined"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </Button>

      <Typography fontWeight="bold">
        Page {page}
      </Typography>

      <Button
        variant="outlined"
        onClick={() => setPage(page + 1)}
      >
        Next
      </Button>

      <Button
        variant="contained"
        onClick={refreshNotifications}
      >
        Refresh
      </Button>
    </Box>
  );
}