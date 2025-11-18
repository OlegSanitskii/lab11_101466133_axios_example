import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import BooksList from './components/books/BooksList';

function App() {
  return (
    <Router>
      <div>
        <h1>Axios API and Router Examples</h1>

        {/* Navigation */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
          <Link to="/users" style={{ marginRight: "20px" }}>User List</Link>
          <Link to="/books">Books List</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/books" element={<BooksList />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home() {
  return <h2>Welcome! Choose a section above.</h2>;
}

export default App;
