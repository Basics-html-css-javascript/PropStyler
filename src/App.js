import './App.css';
import Greeting from './components/Greeting';
import ProductList from './components/ProductList';
import CourseList from './components/CourseList';
import courses from './components/data/courses';

function App() {
  const products = [
    { id: 1, name: '💻 Laptop', price: 100 },
    { id: 2, name: '📱 Smartphone', price: 500 },
    { id: 3, name: '🎧 Headphone', price: 100 }
  ];

  return (
    <div className="app">
      <Greeting name="Sharada" color="#6a0dad" />
      <ProductList items={products} titleColor="#008080" itemColor="#ff4500" />
      <CourseList courses={courses} titleColor="#4B0082" topicColor="#006400" />
    </div>
  );
}

export default App;
