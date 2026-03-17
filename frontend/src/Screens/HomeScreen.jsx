import {useState, useEffect} from 'react'
import { Col, Container, Row, Alert } from 'react-bootstrap'
import Service from '../Components/Services'
import Loader from './Loader'
import Message from './Message'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { listServices } from '../Redux/Actions/serviceActions'

function HomeScreen() {
    const [services, setServices] = useState([])
    const dispatch = useDispatch()
    const serviceList = useSelector(state => state.serviceList)
    const { loading, error, service } = serviceList
    
    useEffect(() => {
        async function fetchServices() {
            const { data } = await axios.get('http://127.0.0.1:8000/api/services/')
            setServices(data)
        }
        fetchServices()
        dispatch(listServices())
    }, [dispatch])

  return (
    <div>
    <div className='text-center py-5' style={{ backgroundColor: '#f8f9fa' }}>
        <h1>Welcome to Home Cleaning Services</h1>
        <p>We provide top-notch cleaning services for your home. Our team of professionals is dedicated to making your living space spotless and comfortable. Whether you need a one-time deep clean or regular maintenance, we've got you covered. Contact us today to schedule your cleaning service and experience the difference!</p>
    </div>
        <h2 className='py-3 text-center'>Our Services</h2>
        <Container>
            {loading ? (
                <Loader />
            ) : error ? (
                <Alert variant='danger'>{error}</Alert>
            ) : (
                <Row>
                    {service && service.length > 0 ? (
                        services.map(service => (
                            <Col key={service.id || service._id} sm={12} md={6} lg={4} xl={3}>
                                <Service service={service} />
                            </Col>
                        ))
                    ) : (
                        <Col className='text-center w-100'>
                            <p>No services available at the moment.</p>
                        </Col>
                    )}
                </Row>
            )}
        </Container>
    </div>
  )
}

export default HomeScreen