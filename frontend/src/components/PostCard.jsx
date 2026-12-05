import { Link } from 'react-router-dom';

export default function PostCard({ post, onEdit, onDelete }) {
  const formattedDate = post.created_at
    ? new Date(post.created_at).toLocaleDateString()
    : '';

  return (
    <article className="card">
      <Link to={`/post/${post.slug}`} className="card-image-wrap">
        <img
          src={post.image_url || '/images/post-js-basics.png'}
          alt={post.title}
          className="card-image"
          loading="lazy"
        />
      </Link>
      <div className="card-meta">
        <span className="badge">{post.category_name}</span>
        {formattedDate && <time dateTime={post.created_at}>{formattedDate}</time>}
      </div>
      <h3>
        <Link to={`/post/${post.slug}`}>{post.title}</Link>
      </h3>
      <p>{post.meta_description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Link to={`/post/${post.slug}`}>Read article &rarr;</Link>
        {(onEdit || onDelete) && (
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {onEdit && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onEdit(post)}
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(post)}
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
