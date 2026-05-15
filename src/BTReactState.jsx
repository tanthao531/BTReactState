import {useState} from 'react'



const BTReactState = () => {

  const [selectedGlasses, setSelectedGlasses] = useState("/glassesImage/v7.png");
  const handleGlassesClick = (item) => {
    setSelectedGlasses(item);
  }
  

  return (
    <div>
      <div className="container-fluid">
  {/* Background */}
  <img
    className="w-100 opacity-25 position-relative"
    src="/glassesImage/background.jpg"
    alt="background"
  />

  {/* Content */}
  <div
    className="position-absolute top-50 start-50 translate-middle"
    style={{ width: "100%" }}
  >
    {/* Model Images */}

    <div className="d-flex justify-content-center gap-5 mb-5">
  {/* Khuôn mặt */}
  <div className="position-relative">

  <img className="position-relative"
    style={{ width: "300px", height: "300px" }}
    src="/glassesImage/model.jpg"
    alt="model"
  />

  {/* Kính đeo lên mặt */}
  <img
    
    style={{
      position: "absolute",
      width: "140px",
      top: "70px",
      left: "80px",
      zIndex: 1,
      opacity: 0.8,
    }}
    src={selectedGlasses}
    alt={`glasses-${7}`}
  />
  </div>
</div>
    {/* Glasses List */}
    <div className="container">
      <div className="row gap-3 p-3 bg-secondary justify-content-center">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
          <a onClick={() => handleGlassesClick(`/glassesImage/v${item}.png`)}
            key={item}
            href="#"
            className="col-2 d-flex justify-content-center"
          >
            <img
              style={{ width: "200px", height: "70px" }}
              src={`/glassesImage/v${item}.png`}
              alt={`glasses-${item}`}
            />
          </a>
        ))}
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default BTReactState