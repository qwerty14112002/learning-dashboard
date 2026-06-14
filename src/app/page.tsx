import { supabase } from '@/lib/supabase';
import type { Course } from '@/types';
import Sidebar from '@/components/Sidebar';
import BentoGrid from '@/components/BentoGrid';

async function getCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return (data as Course[]) ?? [];
  } catch (err) {
    console.error('[getCourses]', err);
    return [];
  }
}

export const revalidate = 60;

export default async function Page() {
  const courses = await getCourses();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 md:p-5 pb-20 lg:pb-5 overflow-y-auto">
        <BentoGrid courses={courses} />
      </main>
    </div>
  );
}
