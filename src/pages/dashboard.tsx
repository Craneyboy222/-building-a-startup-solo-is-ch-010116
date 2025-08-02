import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchVideos } from '../store/videosSlice';
import VideoList from '../components/VideoList';
import TaskList from '../components/TaskList';
import Calendar from '../components/Calendar';

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const videos = useSelector((state: RootState) => state.videos.items);
  const tasks = useSelector((state: RootState) => state.tasks.items);
  const loading = useSelector((state: RootState) => state.videos.loading);
  const error = useSelector((state: RootState) => state.videos.error);

  React.useEffect(() => {
    dispatch(fetchVideos());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className=\