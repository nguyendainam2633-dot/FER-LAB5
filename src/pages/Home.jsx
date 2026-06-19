import React from 'react';
import { Carousel } from 'react-bootstrap';

const avatarList = [
  'images/avatar-1.jpg',
  'images/avatar-2.jpg',
  'images/avatar-3.jpg',
  'images/avatar-4.jpg',
  'images/avatar-5.jpg',
  'images/avatar-6.jpg',
];

function Home() {
  return (
    <div>
      {/* CAROUSEL - sát lề */}
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide-1.jpg"
            alt="Slide 1"
            style={{ height: '500px', objectFit: 'cover' }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide-2.jpg"
            alt="Slide 2"
            style={{ height: '500px', objectFit: 'cover' }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide-3.jpg"
            alt="Slide 3"
            style={{ height: '500px', objectFit: 'cover' }}
          />
        </Carousel.Item>
      </Carousel>

      {/* HÀNG ẢNH TRÒN */}
      <div
  style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: '24px 60px 16px',
  }}
>
        {avatarList.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`avatar-${index + 1}`}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #222',
            }}
          />
        ))}
      </div>

      {/* TIÊU ĐỀ - đỏ đô, góc dưới trái */}
      <div style={{ padding: '8px 32px 32px' }}>
        <p
          style={{
            color: '#c23546',
            fontFamily: 'sans-serif',
            fontWeight: '400',
            fontSize: '20px',
            margin: 0,
          }}
        >
          This is Home Page
        </p>
      </div>
    </div>
  );
}

export default Home;