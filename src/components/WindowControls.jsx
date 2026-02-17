import useWindowStrore from "#store/window"

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindowStrore();

  return (
    <div id="window-controls">
      <div className="close" onClick={() => closeWindow(target)} />
      <div className="minimize" />
      <div className="maximize" />
    </div>
  )
}

export default WindowControls