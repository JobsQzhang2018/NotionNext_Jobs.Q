import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'

const NotionPage = dynamic(() => import('@/components/NotionPage'))

const Announcement = ({ notice }) => {
  const { locale } = useGlobal()
  if (!notice || Object.keys(notice).length === 0) {
    return <></>
  }
  return <div className="sm:px-3 w-full">
        <div
            data-aos="zoom-in"
            data-aos-duration="500"
            data-aos-once="true"
            data-aos-anchor-placement="top-bottom"
            className="matery-announcement mb-4 bg-transparent p-2 overflow-auto">
            <div className="text-base flex flex-nowrap justify-between">
                <div className="font-medium text-gray-600">
                    <i className="mx-2 fas fa-bullhorn" />{locale.COMMON.ANNOUNCEMENT}
                </div>
            </div>
            {notice && (<div id="announcement-content" className="text-gray-900">
                <NotionPage post={notice} className='text-center ' />
            </div>)}
        </div>
    </div>
}
export default Announcement
