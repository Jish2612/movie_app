import React, { useState } from "react";
import { Container, Typography, Box } from "@mui/material";
import MovieList from "./components/MovieList";
import GenreFilter from "./components/GenreFilter";

const movies = [
  { title: "The Shawshank Redemption", genre: "Drama", year: 1994 },
  { title: "The Godfather", genre: "Crime", year: 1972 },
  { title: "The Dark Knight", genre: "Action", year: 2008 },
  { title: "12 Angry Men", genre: "Drama", year: 1957 },
  { title: "Schindler's List", genre: "Drama", year: 1993 },
  {
    title: "The Lord of the Rings: The Return of the King",
    genre: "Fantasy",
    year: 2003,
  },
  { title: "The Good, the Bad and the Ugly", genre: "Western", year: 1966 },
  { title: "Forrest Gump", genre: "Drama", year: 1994 },
  { title: "Inception", genre: "Science Fiction", year: 2010 },
  { title: "The Matrix", genre: "Science Fiction", year: 1999 },
  { title: "The Silence of the Lambs", genre: "Thriller", year: 1991 },
  { title: "Saving Private Ryan", genre: "War", year: 1998 },
  { title: "Jurassic Park", genre: "Science Fiction", year: 1993 },
  { title: "Terminator 2: Judgment Day", genre: "Science Fiction", year: 1991 },
  { title: "The Lion King", genre: "Animation", year: 1994 },
];

const genres = [
  "All",
  "Drama",
  "Crime",
  "Action",
  "Fantasy",
  "Western",
  "Science Fiction",
  "Thriller",
  "War",
  "Animation",
];

function App() {
  const [filteredMovies, setFilteredMovies] = useState(movies);
  const [activeGenre, setActiveGenre] = useState("All");

  const handleFilter = (genre) => {
      setActiveGenre(genre);
      if (genre === "All") {
        setFilteredMovies(movies);
      } else {
        const result = movies.filter((movie) => movie.genre === genre);
        setFilteredMovies(result);
      }
    };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        paddingTop: 6,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h3"
          align="center"
          sx={{
            color: "white",
            fontWeight: "bold",
            mb: 4,
            letterSpacing: 1,
          }}
        >
          🎬 Movie Explorer
        </Typography>

        <GenreFilter
          genres={genres}
          onFilter={handleFilter}
          activeGenre={activeGenre}
        />
        <MovieList movies={filteredMovies} />
      </Container>
    </Box>
  );
}

export default App;
