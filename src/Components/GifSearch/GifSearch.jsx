import { Component } from "react";

class GifSearch extends Component {
  state = {
    searchQuery: "",
  };

  handleChange = (e) => {
    const newQuery = e.currentTarget.value.toLowerCase();
    this.setState({ searchQuery: newQuery });
    this.props.onSubmit(newQuery);
  };
  render() {
    return (
      <>
        <input className="app__input" type="text" placeholder="Search for gifs" value={this.state.searchQuery} onChange={this.handleChange} />
      </>
    );
  }
}
export default GifSearch;
