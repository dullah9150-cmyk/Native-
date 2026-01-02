import React, { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Container } from "react-bootstrap";
import "./Fooditems.css"; 

function FoodItems() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get("http://localhost:5000/food");
        setFoods(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchFoods();
  }, []);

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Food Items</h1>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {foods.map((food) => (
          <Col key={food.id}>
            <div className="flip-card">
              <div className="flip-card-inner">
                {/* Front Side - Image */}
                <div className="flip-card-front">
                  <img src={food.image} alt={food.name} className="card-image" />
                </div>
                {/* Back Side - Name & Description */}
                <div className="flip-card-back">
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default FoodItems;
