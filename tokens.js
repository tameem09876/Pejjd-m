// status can be "online", "idle", "dnd", or "invisible" or "offline"

export default [

 {

 channelId: "1414845507766845542",

 serverId: "766953289409232896",

 token: process.env.token1,

 selfDeaf: false,

 autoReconnect: {

 enabled: true,

 delay: 30, // ثواني

 maxRetries: 30,

 },

 presence: {

 status: "idle",

 },

 selfMute: false,

 },

]; 
