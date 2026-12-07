const FALLBACK_BOOKS = [
  {
    id: 'fb-1',
    title: 'Eloquent JavaScript: A Modern Introduction to Programming',
    author: 'Marijn Haverbeke',
    year: 2018,
    subject: 'JavaScript & Web Dev',
  },
  {
    id: 'fb-2',
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Thomas H. Cormen',
    year: 2022,
    subject: 'Data Structures & Algorithms',
  },
  {
    id: 'fb-3',
    title: 'Hands-On Machine Learning with Scikit-Learn',
    author: 'Aurélien Géron',
    year: 2022,
    subject: 'AI & Machine Learning',
  },
  {
    id: 'fb-4',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    year: 2019,
    subject: 'DBMS',
  },
  {
    id: 'fb-5',
    title: 'Operating System Concepts',
    author: 'Peter B. Galvin',
    year: 2018,
    subject: 'Operating Systems',
  },
  {
    id: 'fb-6',
    title: 'Learning React: Modern Patterns for Developing React Apps',
    author: 'Alex Banks & Eve Porcello',
    year: 2020,
    subject: 'React',
  },
];

/**
 * Searches Open Library REST API with pagination and offline fallback.
 */
export async function searchStudyBooks(query = 'react javascript', page = 1, signal) {
  const cleanQuery = query.trim() || 'computer science';
  const limit = 6;
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
    cleanQuery
  )}&page=${page}&limit=${limit}`;

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();
    const docs = Array.isArray(data.docs) ? data.docs : [];
    const books = docs.map((item, idx) => ({
      id: item.key || `${page}-${idx}`,
      title: item.title || 'Untitled Textbook',
      author: item.author_name?.[0] || 'Unknown Author',
      year: item.first_publish_year || 'N/A',
      subject: item.subject?.[0] || 'Computer Science',
      openLibraryUrl: item.key ? `https://openlibrary.org${item.key}` : 'https://openlibrary.org',
    }));

    return {
      books,
      totalResults: Math.min(data.numFound || books.length, 60),
      pageSize: limit,
      isFallback: false,
    };
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }

    // Fallback sample books when network/API is unavailable
    const filtered = FALLBACK_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(cleanQuery.toLowerCase()) ||
        b.subject.toLowerCase().includes(cleanQuery.toLowerCase())
    );
    const list = filtered.length > 0 ? filtered : FALLBACK_BOOKS;

    return {
      books: list,
      totalResults: list.length,
      pageSize: limit,
      isFallback: true,
    };
  }
}
