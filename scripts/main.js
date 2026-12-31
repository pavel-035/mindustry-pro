Log.info("[Mindustry Pro] JavaScript entry point loaded");
Events.on(EventType.ClientLoadEvent, cons(function(event){
    Log.info("[Mindustry Pro] Client loaded successfully");
    Vars.ui.showInfoToast("Mindustry Pro 0.0.1 loaded", 5);
}));
