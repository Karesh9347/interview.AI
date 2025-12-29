import React from 'react'
import { Nav, Button } from 'react-bootstrap';

const SidebarItem = ({ icon, label, active, onClick, open }) => {
    return (
    <Nav.Item>
      <Button
        variant="link"
        onClick={onClick}
        className={`text-start w-100 d-flex align-items-center text-decoration-none`}
        style={{
          border: 'none',
          padding: open ? '0.6rem 1.25rem' : '0.6rem 0.75rem',
          justifyContent: open ? 'flex-start' : 'center',
          transition: 'all 0.3s ease',
          color: active ? 'rgba(0,0,0,0.85)' : '#ffffff',
          borderRadius: 6,
          textAlign: 'left',
        }}
      >
        <span style={{ color: 'inherit', display: 'inline-flex', alignItems: 'center' }}>
          {React.isValidElement(icon) ? React.cloneElement(icon, { size: 20 }) : icon}
        </span>

        {open && (
          <span
            style={{
              fontSize: '0.95rem',
              whiteSpace: 'nowrap',
              paddingLeft: 12,
              color: 'inherit',
            }}
          >
            {label}
          </span>
        )}
      </Button>
    </Nav.Item>
  )
}

export default SidebarItem

