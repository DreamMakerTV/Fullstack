import "./Box.css";

export const Box = (props) => {
  const isDiscount = props.isDiscount;
  const isLoading = props.isLoading;

  if (isLoading) {
    return (
      <div>
        <h1>Loading</h1>
      </div>
    );
  }

  return (
    <div>
      <div className="image">
        {isDiscount && <div className="discount">Sale</div>}
      </div>
      <h3 className="title">Ristretto Bianco</h3>
      <p className="description">Only at Cafe and Delivery</p>
      <div>
        <p>5.00$</p>
        {isDiscount && <p>6.00$</p>}
      </div>
      {isDiscount && <p>Get 20% Off in App</p>}
    </div>
  );
};
