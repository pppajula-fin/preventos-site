/* js/posts.js — Shared blog post store
   All pages read/write through this module.
   Posts are persisted in localStorage under key "preventos_posts".
*/

const PostStore = (() => {
  const KEY = 'preventos_posts';

  function all() {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  }

  function save(posts) {
    localStorage.setItem(KEY, JSON.stringify(posts));
  }

  function get(id) {
    return all().find(p => p.id === id) || null;
  }

  function upsert(post) {
    const posts = all();
    const idx = posts.findIndex(p => p.id === post.id);
    if (idx >= 0) posts[idx] = post;
    else posts.push(post);
    save(posts);
  }

  function remove(id) {
    save(all().filter(p => p.id !== id));
  }

  function published() {
    return all().filter(p => p.status === 'published');
  }

  function generateId() {
    return 'post_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  }

  function today() {
    return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function newPost() {
    return {
      id:       generateId(),
      title:    '',
      excerpt:  '',
      content:  { en: '', fi: '', sv: '' },
      coverUrl: '',
      tags:     [],
      author:   'Pasi Pajula',
      status:   'draft',
      date:     today(),
      linkedin: ''
    };
  }

  return { all, save, get, upsert, remove, published, generateId, today, newPost };
})();
