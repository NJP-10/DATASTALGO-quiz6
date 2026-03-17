import {useState, useEffect} from 'react'
import { Link, useParams } from 'react-router-dom'
import {Row, Col, Image, ListGroup, Button, Card} from 'react-bootstrap'
import services from '../services'
import axios from 'axios'

function DetailScreen() {
  const { id } = useParams()
  const [services, setServices] = useState([])

  useEffect(() => {
    async function fetchServices() {
      const { data } = await axios.get('http://127.0.0.1:8000/api/services/')
      setServices(data)
    }
    fetchServices()
  }, [])

  const service = services.find((s) => s.id === id)

  if (!service) {
    return <div>Service not found</div>
  }

  return (
    <div>
      <Link to="/" className="btn btn-light my-3">Go Back</Link>
      <Row>
        <Col md={6}>
          <Image src={service.image} alt={service.name} fluid />
        </Col>
        <Col md={6}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h3>{service.name}</h3>
            </ListGroup.Item>
            <ListGroup.Item>
              <p>{service.description}</p>
            </ListGroup.Item>
            <ListGroup.Item>
                <strong>Rating: {service.rating}</strong>
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Price: ${service.price.toFixed(2)}</strong>
            </ListGroup.Item>
            <ListGroup.Item>
                <strong>Duration: {service.duration} hours</strong>
            </ListGroup.Item>
            <ListGroup.Item>
                <strong>Expert: {service.expertname}</strong>
            </ListGroup.Item>
            <ListGroup.Item>
              <Button variant="primary" block>
                Book Now
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Col>
      </Row>
    </div>
  )
}

export default DetailScreen
