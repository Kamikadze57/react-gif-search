import "./App.css";
import { Component } from "react";
import GifList from "./Components/GifList/GifList";
import GifSearch from "./Components/GifSearch/GifSearch";

const API_KEY = "ipD0RhGpFqb67w1p6WwLW5J9IAD08VHL";
const LIMIT = 12;

class App extends Component {
  state = {
    searchQuery: "",
    gifs: [],
  };
  fetchGifs = async () => {
    const { searchQuery } = this.state;
    if (!searchQuery) {
      this.setState({ gifs: [] });
      return;
    }
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${searchQuery}&limit=${LIMIT}&offset=0&rating=g&lang=en`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`GIF не знайдено за запитом: ${searchQuery}`);
      }
      const data = await response.json();
      this.setState({ gifs: data.data });
    } catch (error) {
      console.error(error);
    }
  };
  handleSearch = (query) => {
    this.setState({ searchQuery: query }, () => {
        this.fetchGifs();
    });
  }
  render() {
    return (
      <div className="app">
        <h1 className="app__title">Gif Search</h1>
        <GifSearch onSubmit={this.handleSearch} />
        {this.state.gifs.length > 0 && <GifList gifs={this.state.gifs} />}
      </div>
    );
  }
}

export default App;
