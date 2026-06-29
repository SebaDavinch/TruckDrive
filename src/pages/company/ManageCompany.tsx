import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ManageCompany() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  useEffect(() => { navigate(`/company/${slug ?? ''}`, { replace: true }); }, [slug, navigate]);
  return null;
}
