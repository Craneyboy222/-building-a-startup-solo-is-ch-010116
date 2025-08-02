import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { updateProfile, fetchProfile } from '../store/profileSlice';
import TextInput from '../components/TextInput';
import Button from '../components/Button';

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile.data);
  const loading = useSelector((state: RootState) => state.profile.loading);
  const error = useSelector((state: RootState) => state.profile.error);
  const [name, setName] = React.useState(profile.name);
  const [email, setEmail] = React.useState(profile.email);

  React.useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateProfile({ name, email }));
  };

  return (
    <div className=\