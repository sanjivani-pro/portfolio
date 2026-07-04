export const fetchCommentsService = async () => {
  const res = await fetch('/api/comments');
  if (!res.ok) return [];
  const json = await res.json();
  return json.data || [];
}

export const likeCommentService = async (
  id: string,
  currentLikes: number
) => {
  const newLikes = (currentLikes || 0) + 1
  const res = await fetch(`/api/comments/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ likes: newLikes })
  });
  if (!res.ok) throw new Error('Failed to like comment');
  return newLikes;
}

export const uploadCommentImageService = async (
  image: File
) => {
  const formData = new FormData();
  formData.append('file', image);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });

  if (!res.ok) throw new Error('Upload failed');
  const json = await res.json();
  return json.url;
}

export const createCommentService = async ({
  name,
  comment,
  imageUrl,
}: {
  name: string
  comment: string
  imageUrl: string | null
}) => {
  const res = await fetch('/api/comments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      comment,
      image_url: imageUrl,
      likes: 0,
      replies: [],
      is_pinned: false,
    })
  });
  if (!res.ok) throw new Error('Failed to create comment');
  const json = await res.json();
  return json.data;
}