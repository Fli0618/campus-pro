import { useEffect, useRef } from 'react';
import { useResumeStore } from '@/store/use-resume-store';
import { supabase } from '@/lib/supabase';
import { useDebounce } from '@/hooks/use-debounce';

export function useSyncResume() {
  const { resumeData } = useResumeStore();
  const debouncedData = useDebounce(resumeData, 2000); // 2秒防抖，避免频繁请求
  const isFirstLoad = useRef(true);

  useEffect(() => {
    async function syncData() {
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const user = session.user;

      // 使用 upsert 同步数据
      try {
        const { error } = await supabase
          .from('resumes')
          .upsert({
            user_id: user.id,
            content: debouncedData,
            updated_at: new Date().toISOString(),
          }, {
            onConflict: 'user_id'
          });

        if (error) {
          // 演示模式下忽略 404/403 错误
          if (error.code !== '42P01') { 
            console.error('Failed to sync resume to cloud:', error);
          }
        } else {
          console.log('Resume synced to cloud');
        }
      } catch {
        // Silently fail in demo mode
      }
    }

    syncData();
  }, [debouncedData]);
}
