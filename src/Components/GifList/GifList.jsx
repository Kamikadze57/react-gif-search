import { Component } from "react";

class GifList extends Component {
  render() {
    const { gifs } = this.props;
    console.log(gifs);
    return (
      <>
        <ul className="app__list">
          {gifs.map(({ id, images, title }) => (
            <li className="app__item" key={id}>
              <img className="app__gif" src={images.fixed_height.url} alt={title} />
            </li>
          ))}
        </ul>
      </>
    );
  }
}
export default GifList;
