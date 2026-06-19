import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home',    path: '/'        },
  { label: 'About',   path: '/about'   },
  { label: 'News',    path: '/news'    },
  { label: 'Quizzes', path: '/quizzes' },
  { label: 'Contact', path: '/contact' },
];

function Navigation() {
  const location = useLocation();

  const navStyle = {
    display: 'flex',
    gap: '32px',
    padding: '16px 32px',
    borderBottom: '1px solid #ccc',
    backgroundColor: '#fff',
    listStyle: 'none',
    margin: 0,
  };

  const getLinkStyle = (path) => {
    // Trang Home chỉ active khi path === '/' chính xác
    const isActive =
      path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(path);

    return {
      color: isActive ? '#000000' : '#7f7f7f',
      textDecoration: 'none',
      fontSize: '22px',
      fontFamily: 'sans-serif',
      fontWeight: '300',         // thanh mảnh
      cursor: 'pointer',
      transition: 'color 0.2s',
    };
  };

  return (
    <nav>
      <ul style={navStyle}>
        {navItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path} style={getLinkStyle(item.path)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;