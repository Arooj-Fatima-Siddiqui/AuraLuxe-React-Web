import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [selectedSize, setSelectedSize] = useState('');
  const [priceRange, setPriceRange] = useState(500);
  const [maxPrice, setMaxPrice] = useState(500);
  const [categories, setCategories] = useState(['All Items']);
  const [availableSizes, setAvailableSizes] = useState([]);

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  useEffect(() => {
    fetchProducts();
  }, []);

  // Sync selectedCategory with the URL search parameters (e.g. ?category=hoodies)
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      // Map common slugs to display names
      const slugMap = {
        'hoodies': 'Hoodies',
        'hoodies-women': 'Hoodies',
        'men': 'Men',
        'women': 'Women',
        'shirts': 'Shirts',
        'shirts-women': 'Shirts',
        'accessories': 'Accessories'
      };
      const mappedCat = slugMap[catParam.toLowerCase()] || (catParam.charAt(0).toUpperCase() + catParam.slice(1));
      setSelectedCategory(mappedCat);
    } else {
      setSelectedCategory('All Items');
    }
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      const data = await response.json();
      
      console.log('Products loaded:', data.length);
      
      // Extract categories
      const categoryMap = new Map();
      data.forEach(product => {
        if (product.categories && product.categories.length > 0) {
          product.categories.forEach(cat => {
            if (cat.name) {
              categoryMap.set(cat.name, (categoryMap.get(cat.name) || 0) + 1);
            }
          });
        }
      });
      
      const sortedCategories = ['All Items', ...Array.from(categoryMap.keys()).sort()];
      setCategories(sortedCategories);
      
      // Extract available sizes from products
      const sizesSet = new Set();
      data.forEach(product => {
        // Check attributes
        if (product.attributes && product.attributes.length > 0) {
          product.attributes.forEach(attr => {
            if (attr.name === 'Size' || attr.name === 'size' || attr.slug === 'size') {
              if (attr.options && attr.options.length > 0) {
                attr.options.forEach(size => sizesSet.add(size));
              }
            }
          });
        }
        // Check variations
        if (product.variations && product.variations.length > 0) {
          product.variations.forEach(variation => {
            if (variation.attributes && variation.attributes.length > 0) {
              variation.attributes.forEach(attr => {
                if ((attr.name === 'Size' || attr.name === 'size') && attr.option) {
                  sizesSet.add(attr.option);
                }
              });
            }
          });
        }
      });
      
      // If no sizes found, use default sizes
      const finalSizes = sizesSet.size > 0 ? Array.from(sizesSet).sort() : allSizes;
      setAvailableSizes(finalSizes);
      console.log('Available sizes:', finalSizes);
      
      const prices = data.map(p => parseFloat(p.price) || 0);
      const max = Math.max(...prices, 100);
      setMaxPrice(max);
      setPriceRange(max);
      
      setProducts(data);
      setFilteredProducts(data);
      
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Check if product has a specific size
  const productHasSize = (product, size) => {
    // Check attributes
    if (product.attributes && product.attributes.length > 0) {
      const sizeAttr = product.attributes.find(attr => 
        attr.name === 'Size' || attr.name === 'size' || attr.slug === 'size'
      );
      if (sizeAttr && sizeAttr.options) {
        return sizeAttr.options.includes(size);
      }
    }
    
    // Check variations
    if (product.variations && product.variations.length > 0) {
      return product.variations.some(variation =>
        variation.attributes && variation.attributes.some(attr =>
          (attr.name === 'Size' || attr.name === 'size') &&
          attr.option === size
        )
      );
    }
    
    // If no size data found, return true (show all products)
    return true;
  };

  useEffect(() => {
    let filtered = [...products];

    // Category Filter
    if (selectedCategory !== 'All Items') {
      filtered = filtered.filter(product => {
        if (!product.categories || product.categories.length === 0) return false;
        return product.categories.some(cat => cat.name === selectedCategory);
      });
    }

    // Size Filter - FIXED
    if (selectedSize) {
      filtered = filtered.filter(product => {
        return productHasSize(product, selectedSize);
      });
    }

    // Price Filter
    filtered = filtered.filter(product => {
      const price = parseFloat(product.price) || 0;
      return price <= priceRange;
    });

    setFilteredProducts(filtered);
  }, [selectedCategory, selectedSize, priceRange, products]);

  const clearAllFilters = () => {
    setSelectedCategory('All Items');
    setSelectedSize('');
    setPriceRange(maxPrice);
  };

  const getCategoryCount = (category) => {
    if (category === 'All Items') return products.length;
    return products.filter(p => {
      if (!p.categories) return false;
      return p.categories.some(c => c.name === category);
    }).length;
  };

  if (loading) {
    return (
      <div className="text-center py-5" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading products...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', gap: '30px' }}>
        
        {/* LEFT SIDE - FILTERS */}
        <div style={{ width: '280px', flexShrink: 0 }}>
          <div style={{ 
            background: '#fff', 
            borderRadius: '8px', 
            padding: '20px',
            position: 'sticky',
            top: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h5 style={{ fontWeight: 'bold', margin: 0 }}>FILTERS</h5>
              <button 
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#000',
                  fontSize: '14px',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
                onClick={clearAllFilters}
              >
                Clear All
              </button>
            </div>
            
            <p style={{ color: '#999', fontSize: '14px', marginBottom: '15px' }}>
              Showing {filteredProducts.length} items
            </p>

            {/* Categories */}
            <div style={{ marginBottom: '20px' }}>
              <h6 style={{ fontWeight: 'bold', marginBottom: '10px' }}>CATEGORIES</h6>
              {categories.map((category) => {
                const count = getCategoryCount(category);
                if (count === 0 && category !== 'All Items') return null;
                return (
                  <div
                    key={category}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '6px 0',
                      cursor: 'pointer',
                      borderBottom: '1px solid #f5f5f5',
                      fontWeight: selectedCategory === category ? 'bold' : 'normal',
                      color: selectedCategory === category ? '#000' : '#666',
                      fontSize: '14px'
                    }}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{category}</span>
                    <span style={{ color: '#999' }}>({count})</span>
                  </div>
                );
              })}
            </div>

            {/* Price */}
            <div style={{ marginBottom: '20px' }}>
              <h6 style={{ fontWeight: 'bold', marginBottom: '10px' }}>MAX PRICE</h6>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>${Math.min(50, priceRange)}</span>
                <span>${priceRange}</span>
              </div>
              <input
                type="range"
                style={{ width: '100%', height: '4px', background: '#ddd', borderRadius: '2px' }}
                min={0}
                max={maxPrice}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
            </div>

            {/* Sizes */}
            <div>
              <h6 style={{ fontWeight: 'bold', marginBottom: '10px' }}>SIZE</h6>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: selectedSize === size ? '2px solid #000' : '1px solid #ddd',
                      background: selectedSize === size ? '#000' : 'white',
                      color: selectedSize === size ? 'white' : '#333',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontSize: '13px'
                    }}
                    onClick={() => setSelectedSize(selectedSize === size ? '' : size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
                  Showing products with size: <strong>{selectedSize}</strong>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - PRODUCTS */}
        <div style={{ flex: 1 }}>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 0' }}>
              <h4>No items match your filters</h4>
              <p style={{ color: '#999' }}>
                {selectedSize && `No products available in size "${selectedSize}"`}
              </p>
              <button 
                style={{ 
                  background: '#000', 
                  color: 'white', 
                  border: 'none',
                  padding: '10px 30px',
                  cursor: 'pointer'
                }}
                onClick={clearAllFilters}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {filteredProducts.map((product) => (
                <div key={product.id} style={{
                  border: '1px solid #f0f0f0',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  background: '#fff'
                }}>
                  <div style={{ position: 'relative', overflow: 'hidden', background: '#f8f8f8' }}>
                    {product.on_sale && (
                      <span style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        background: '#ff4d4d',
                        color: 'white',
                        padding: '2px 10px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: '4px'
                      }}>
                        -20%
                      </span>
                    )}
                    <img 
                      src={product.images?.[0]?.src || 'https://via.placeholder.com/300'} 
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '250px',
                        objectFit: 'cover',
                        transition: 'transform 0.3s'
                      }}
                    />
                  </div>
                  <div style={{ padding: '12px 14px' }}>
                    <h6 style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      marginBottom: '4px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {product.name}
                    </h6>
                    <p style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#000',
                      marginBottom: '2px'
                    }}>
                      ${parseFloat(product.price).toFixed(2)}
                    </p>
                    {product.categories && product.categories.length > 0 && (
                      <small style={{ fontSize: '12px', color: '#999' }}>
                        {product.categories.map(c => c.name).join(', ')}
                      </small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;