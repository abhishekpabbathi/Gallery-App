import './index.css'

const ThumbnailItem = props => {
  const {eachImage, setActiveId, activeId} = props
  const {id, thumbnailUrl, thumbnailAltText} = eachImage

  const isActive = id === activeId
  const thumbnailClass = isActive ? 'image active' : 'image'

  return (
    <li className="ListEl">
      <button
        type="button"
        onClick={() => setActiveId(id)}
        className="thumbnail-button"
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={thumbnailClass}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
