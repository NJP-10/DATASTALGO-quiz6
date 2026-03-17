import React from 'react'
import { Card } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

function Services({ service }) {
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/service/${service.id}`)
  }

  return (
    <Card className='my-3 p-3 rounded' onClick={handleCardClick} style={{ cursor: 'pointer' }}>
        <Card.Img src={service.image} variant='top' />
        <Card.Body>
            <Card.Title as='div'>
                <strong>{service.name}</strong>
            </Card.Title>
            <Card.Text as='div'>
                <div className='my-3'>{service.description}</div>
            </Card.Text>
            <Card.Text as='div'>
                <div className='my-3'>Rating: {service.rating}</div>
            </Card.Text>
        </Card.Body>
    </Card>
  )
}

export default Services
