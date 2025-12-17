export default function Guitar({guitar,addToCard}) {

        const { name, id, image, description, price }=guitar;

    return (
        <div className="col-md-6 col-lg-4 my-4 row align-items-center">
            <div className="col-4">
                <img className="img-fluid"
                    src={`./public/img/${image}.jpg`}
                    alt={`es la imagen de una guitarra llamada : ${name}`}
                   />
            </div>
            <div className="col-8">
                <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
                <p>{description}</p>
                <p className="fw-black text-primary fs-3">$ {price}</p>
                <button
                    type="button"
                    className="btn btn-dark w-100"
                    pointer
                    onClick={()=>addToCard(guitar)}
                >AGREGAR AL CARRITO</button>
            </div>
        </div>
    )
}


            {/*<div id={id}>
            <img src={`./img/${image}.jpg`}/>
            <h5>{name}</h5>
            <small>{price}</small>
            <p>{description}</p>
            <button
            onClick={()=>addToCard(guitar)}
            >Arregrar carrito</button>
        </div> */}