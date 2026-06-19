import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const newLists = [
  {
    id: 1,
    title: "Woman bakes expletive-laden pies to 'get a rise' out of her grandmother in annual tradition",
    description: '"What started as a means to get a rise out of my Grammy has snowballed into a weird family tradition," wrote Jess Lydon.',
    images: 'https://picsum.photos/300/200?random=21',
  },
  {
    id: 2,
    title: 'Martha Stewart shows off her 30 pies after canceled Thanksgiving dinner plans',
    description: 'Queen of Thanksgiving Martha Stewart may not be hosting a turkey dinner this year but fret not, she will still be celebrating with literally 30 pies.',
    images: 'https://picsum.photos/300/200?random=22',
  },
  {
    id: 3,
    title: 'Burger King is testing a new breakfast sandwich',
    description: 'This is a win for the flatbread fans.',
    images: 'https://picsum.photos/300/200?random=23',
  },
  {
    id: 4,
    title: 'Popeyes permanently adds chicken wings to its menu',
    description: "And you can get 'em in five different flavors.",
    images: 'https://picsum.photos/300/200?random=24',
  },
  {
    id: 5,
    title: 'Top salmon with a sizzling mix of aromatics and spices',
    description: 'Tadka is a ubiquitous South Asian technique that adds a dramatic last-minute coat of flavor.',
    images: 'https://picsum.photos/300/200?random=25',
  },
  {
    id: 6,
    title: '80 Christmas dinner ideas for the ultimate holiday feast',
    description: 'Build the perfect Christmas menu with these delicious recipes.',
    images: 'https://picsum.photos/300/200?random=26',
  },
  {
    id: 7,
    title: 'How to make the easiest prime rib roast for the holidays',
    description: 'Use these tips and tricks to make a juicy and amazingly delicious prime rib roast.',
    images: 'https://picsum.photos/300/200?random=27',
  },
  {
    id: 8,
    title: 'Turn leftover turkey into a flavorful Waldorf salad',
    description: 'This light, bright turkey salad is the best post-Thanksgiving lunch.',
    images: 'https://picsum.photos/300/200?random=28',
  },
];

const linkStyle = {
  fontSize: '0.83rem',
  color: '#0d6efd',
  textDecoration: 'underline',
  wordBreak: 'break-word',
  whiteSpace: 'normal',
  display: 'block',
  marginTop: '8px',
};

function News() {
  return (
    <Container className="my-4">
      <h4
        style={{
          color: '#c23546',
          fontFamily: 'sans-serif',
          fontWeight: '500',
          marginBottom: '24px',
        }}
      >
        News Category
      </h4>

      <Row>
        {newLists.map((news) => (
          <Col key={news.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={news.images}
                alt={news.title}
                style={{ height: '160px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Text style={{ fontSize: '0.83rem', color: '#555', flexGrow: 1 }}>
                  {news.description}
                </Card.Text>
                <a href="#!" style={linkStyle}>
                  {news.title}
                </a>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default News;