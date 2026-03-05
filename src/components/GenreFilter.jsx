import React from "react";
import { Box, Button } from "@mui/material";

const GenreFilter = ({ genres, onFilter, activeGenre }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 2,
        mb: 4,
      }}
    >
      {genres.map((genre, index) => (
        <Button
          key={index}
          variant="contained"
          onClick={() => onFilter(genre)}
          sx={{
            borderRadius: "20px",
            padding: "6px 18px",
            fontWeight: 600,
            background:
              activeGenre === genre
                ? "#ff9800"
                : "linear-gradient(45deg,#2196F3,#21CBF3)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            transition: "0.3s",
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        >
          {genre}
        </Button>
      ))}
    </Box>
  );
};

export default GenreFilter;
