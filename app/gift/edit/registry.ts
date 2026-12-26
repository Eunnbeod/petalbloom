import AboutEditor from "../editor/AboutEditor";
import LetterEditor from "../editor/LetterEditor";
import PhotoEditor from "../editor/PhotoEditor";
import SpotifyEditor from "../editor/SpotifyEditor";
import BouquetEditor from "../editor/BouquetEditor";
import PasscodeEditor from "../editor/PasscodeEditor";

export const editorRegistry = {

    about: AboutEditor,

    letter: LetterEditor,

    photo: PhotoEditor,

    spotify: SpotifyEditor,

    bouquet: BouquetEditor,

    passcode: PasscodeEditor,

};