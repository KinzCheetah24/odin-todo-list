import { loadLocalStorage } from "./localStorageLogic";
import "./style.css";
import { todoListLogic } from "./todoListLogic";

const controller = new todoListLogic();

controller.init();