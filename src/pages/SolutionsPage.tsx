import React from 'react';
import { motion } from 'motion/react';
import { 
  Video, 
  Calendar, 
  Database, 
  Users, 
  Phone, 
  MessageSquare, 
  Zap, 
  Layout, 
  Code,
  ArrowUpRight
} from 'lucide-react';

const integrations = [
  {
    category: "Conferencing",
    description: "Record your videoconference meetings thanks to our integrations with your favorite tools",
    items: [
      { name: "Google Meet", description: "Invite your assistant to your meeting and receive automatic transcripts, clear summaries and follow-up tasks. Increase your efficiency!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_7573334_89f5179886.png" },
      { name: "Microsoft Teams", description: "Simplify your meetings with our integration of Teams with ULTRA FIX. The assistant can join your meetings automatically and record them.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Capture_d_ecran_2022_08_29_a_13_45_38_d1e26f3c95.png" },
      { name: "Zoom", description: "Invite your assistant to your meeting for automatic transcription, accurate summaries and follow-up tasks. Boost your productivity!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Zoom_8bf0225b01.png" },
      { name: "Apizee", description: "Add your assistant to your meetings to benefit from automatic transcriptions, clear summaries and follow-up tasks. Maximize your efficiency!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_apizze_logo_54730b37e0.jpg" },
      { name: "Jitsi", description: "Automate your Jitsi meetings with ULTRA FIX: recording, transcription, summary, and follow-up tasks, all done automatically.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_image_e3746d5807.png" },
      { name: "Webex", description: "Connect Webex with ULTRA FIX and get automatic meeting recording, full transcription, summaries, and follow-up tasks generated effortlessly.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_image_351d7ae915.png" },
    ]
  },
  {
    category: "Calendar",
    description: "Automatically invite the ULTRA FIX assistant to your appointments by connecting your favorite calendars",
    items: [
      { name: "Google Calendar", description: "Synchronize your meetings and plan the participation of the ULTRA FIX assistant. It takes notes and automatically creates summaries for you.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_google_calendar_82442b09c3.png" },
      { name: "Outlook Calendar", description: "Synchronize your meetings and plan the participation of the ULTRA FIX assistant. It takes notes and automatically creates summaries for you.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_microsoft_outlook_icon_40feb11998.webp" },
      { name: "Microsoft Exchange on-premise", description: "Synchronize your meetings and plan the participation of the ULTRA FIX assistant. It takes notes and automatically creates summaries for you.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Microsoft_Exchange_2019_present_svg_e6213578aa.png" },
    ]
  },
  {
    category: "CRM",
    description: "Stay on track with your customers by automatically receiving meeting notes in your CRM.",
    items: [
      { name: "Salesforce", description: "Automate your note-taking and their integration in your CRM. Boost your efficiency!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Salesforce_com_logo_svg_413f0720f5.png" },
      { name: "Hubspot", description: "Enjoy automatic note-taking for your meetings, seamlessly accessible in your CRM records. Revolutionize your call and meeting management!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_hubspot_2fd3578be2.png" },
      { name: "Pipedrive", description: "Take advantage of automatic notes and reports in Pipedrive. Optimize your CRM workflow!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Pipedrive_letter_logo_light_1_6a28c2f6fd.webp" },
      { name: "Odoo", description: "Access your meeting notes and minutes in Odoo to enhance your CRM usage!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_odoo_c906def839.png" },
      { name: "Zoho", description: "Take advantage of automatic note-taking, seamlessly integrated into your CRM. Boost your productivity with ULTRA FIX!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_zoho_504f043752.png" },
      { name: "Sellsy", description: "Access your meeting summaries and notes in Sellsy. Optimize your CRM to the fullest!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Logo_Sellsy_c8c561d7da.png" },
      { name: "Microsoft Dynamics 365 Sales", description: "Get automatic notes that are as complete as they are precise, integrated directly into your CRM. Optimize your sales management!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_microsoft_dynamics_e0a4736e0b.png" },
      { name: "Tribe", description: "Access your meeting summaries and notes in Tribe. Optimize your CRM to the fullest!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_tribe_10fcd5e091.png" },
      { name: "Koban", description: "Koban is the all-in-one CRM designed for SMEs that want to structure their business and boost productivity.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Koban_logotype_vert_d502488f98.png" },
    ]
  },
  {
    category: "ATS",
    description: "Keep your recruitment process organized by automatically syncing interview notes and candidate feedback directly into your ATS.",
    items: [
      { name: "RecruitCRM", description: "Automate your note-taking and their integration in your ATS. Boost your productivity with ULTRA FIX!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_channels4_profile_0ceb54b344.png" },
    ]
  },
  {
    category: "VoIP",
    description: "Automatically import your calls and contacts from your preferred VoIP telephony service.",
    items: [
      { name: "Aircall", description: "Full transcripts, summaries, follow-up tasks, translations, advanced statistics and much more - all automated!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_aircall_008d2f845c.jpeg" },
      { name: "Cloudtalk", description: "Increase your productivity with ULTRA FIX: it transcribes, summarizes, and translates your calls, and much more!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_cloudtalk_fdd4b4ffc4.png" },
      { name: "3CX", description: "Thanks to 3CX and ULTRA FIX integration, you can save precious time: precise transcriptions of your calls, reports, follow-up tasks and much more!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_threecx_36b4e9cd05.png" },
      { name: "Ringover", description: "Revolutionize the way you work with automatic transcriptions, summaries, tasks, translations and advanced statistics!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_ringover_3380140f40.png" },
      { name: "Hubspot VoIP", description: "Full transcripts, summaries, follow-up tasks, translations, advanced statistics and much more - all automated!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_hubspot_2fd3578be2.png" },
      { name: "Vonage Contact Center", description: "Increase your productivity with ULTRA FIX: it transcribes, summarizes, and translates your calls, and much more!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_vonage_69233a0606.png" },
      { name: "Telavox Flow", description: "Discover ULTRA FIX's integration with Telavox Flow: enjoy automatic transcriptions, summaries, tracking, translations and advanced analysis for your calls!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_telavox_flow_cf10f7fc18.png" },
      { name: "ALLOcloud", description: "Integrate ALLOcloud and ULTRA FIX for your calls: full transcripts, summaries, to-dos, translations, advanced statistics and much more!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_allocloud_9e3ffc8315.png" },
      { name: "Keyyo", description: "Full transcriptions, summaries, task tracking, translations, advanced analytics, and more — all fully automated!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_keyyo_a0f2cec68c.png" },
      { name: "Teams Phone", description: "Automatically record your Teams Phone calls with ULTRA FIX. Get transcripts, summaries, follow-up tasks and advanced analytics.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Design_sans_titre_465111807e.png" },
      { name: "Onoff Business", description: "Connect Onoff Business with ULTRA FIX to automatically analyze your calls: recording, transcription, summary, follow-up, and advanced insights.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_image_1e03c534bb.png" },
    ]
  },
  {
    category: "Collaboration",
    description: "Receive real-time notes and alerts on your collaborative tools.",
    items: [
      { name: "Slack", description: "Take advantage of automatic meeting summaries and notifications sent directly to Slack!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_slack_4ee86ae175.png" },
      { name: "Notion", description: "Take advantage of automatic meeting summaries and notifications sent directly to Notion!", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_notion_b3970306ab.png" },
      { name: "Google docs", description: "Automatically send your transcripts, summaries and AI insights to Google Docs with ULTRA FIX.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Design_sans_titre_1_d3064abc63.png" },
      { name: "SharePoint", description: "Connect SharePoint to ULTRA FIX and automatically centralize your AI summaries, transcriptions, and insights within Microsoft 365.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Logo_Share_Point_11c1839053.png" },
    ]
  },
  {
    category: "Automation",
    description: "Seamlessly capture and sync vital information, automate note-taking processes, and streamline data flow across various systems.",
    items: [
      { name: "Zapier", description: "Automatically send your ULTRA FIX-generated notes and reports to your tools using Zapier.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/Zapier_logo_5b7eb9a706.avif" },
      { name: "Make", description: "Automatically send your ULTRA FIX-generated notes and reports to your tools using Make.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_make_4eb1df1181.png" },
      { name: "viaSocket", description: "Automatically send your ULTRA FIX-generated notes and reports to your tools using viaSocket.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/socket_8f1c2eda58.svg" },
    ]
  },
  {
    category: "Extension",
    description: "Extend the assistant's functionalities with our extension.",
    items: [
      { name: "Web extension ULTRA FIX", description: "Invite the ULTRA FIX assistant and take live notes during your meeting. Find your notes directly on your call on ULTRA FIX.", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_Icon_AI_Leexi_Bi_Color_Blue_Green_8f10b6110e.png" },
    ]
  },
  {
    category: "Public API",
    description: "Connect all your tools with ULTRA FIX thanks to our public API.",
    items: [
      { name: "Public API", description: "Integrate ULTRA FIX into your tools using our public API", icon: "https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_reshot_icon_api_PFKQBLJ_8_WR_989333d534.png" },
    ]
  }
];

const SolutionsPage = () => {
  const [activeCategory, setActiveCategory] = React.useState("All");

  const categories = ["All", ...integrations.map(i => i.category)];

  const filteredIntegrations = activeCategory === "All" 
    ? integrations 
    : integrations.filter(i => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Our Integrations and Extensions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Enhance your projects with our integrations with your favorite tools.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat 
                  ? 'bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.3)]' 
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Integration Sections */}
        <div className="space-y-20">
          {filteredIntegrations.map((section, idx) => (
            <motion.div 
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-10 text-center md:text-left">
                <h2 className="text-2xl font-bold text-white mb-3 flex items-center justify-center md:justify-start gap-3">
                  {section.category}
                  <div className="h-px bg-slate-800 flex-grow hidden md:block" />
                </h2>
                <p className="text-slate-400 max-w-2xl">{section.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, itemIdx) => (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.02, translateY: -5 }}
                    className="group relative bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:bg-slate-800/50 transition-all duration-300"
                  >
                    <div className="absolute top-6 right-6 text-slate-600 group-hover:text-emerald-400 transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                    
                    <div className="mb-6">
                      <div className="w-14 h-14 rounded-full bg-white p-2 flex items-center justify-center shadow-lg">
                        <img 
                          src={item.icon} 
                          alt={item.name} 
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;
