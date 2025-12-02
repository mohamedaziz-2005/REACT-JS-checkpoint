import './App.css';
import './style.css';

import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';


import Card from 'react-bootstrap/Card';

function App() {
  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Puff Stor</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">About</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              More
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <div className='divcard'>

      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://volcano-steam.com/1908-large_default/watermelon-ice-wotofo-ultra-20k-puffs-dtl.jpg" />
      <Card.Body>
        <Card.Title>Classic Cream Puff</Card.Title>
        <Card.Text>
          Light, airy choux pastry filled with silky vanilla bean custard and dusted with powdered sugar—a timeless dessert that melts in your mouth.
        </Card.Text>
        <Button variant="primary">19.99 EURO</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://www.egovap.com/img/cms/jnr-puff-falcon-cherry-ice-toulouse.jpg" />
      <Card.Body>
        <Card.Title>Ultra-Light Down Puff</Card.Title>
        <Card.Text>
          Packable, 800-fill power down jacket weighing only 8 oz; provides superior warmth-to-weight ratio for adventures in cold conditions.
        </Card.Text>
        <Button variant="primary">36.99 EURO</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://cdn.youcan.shop/stores/fdb409a17b48c52c88a09bf1518a01a9/products/EdlYNfNxS8Q5icj2z7dmMdxaFWuTgetHi3r04MIN.webp" />
      <Card.Body>
        <Card.Title>Velvet Makeup Puff</Card.Title>
        <Card.Text>
         Ultra-soft, latex-free sponge designed for flawless foundation application; blends seamlessly for an airbrushed finish without absorbing product.
        </Card.Text>
        <Button variant="primary">25.99 EURO</Button>
      </Card.Body>
    </Card>



    </div>

    <div className='divmore'>

      <Form style={{width: '400px'}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        <Form.Check type="checkbox" label="Check me out" />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>





    </div>
      
    </div>
  );
}

export default App;
