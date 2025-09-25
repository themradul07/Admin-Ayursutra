
import NotificationSettings from '../components/NotificationSettings'

const Settings = () => {
  return (
       <div className="p-8 min-h-screen  w-[100%]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500">
           Configure system notifications and perform quick actions.
          </p>
        </div>
        
      </div>


        {/* Content */}
        <NotificationSettings />
        
    
    </div>
  )
}

export default Settings;