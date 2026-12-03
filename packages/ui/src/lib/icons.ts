/**
 * Every interface icon, by the name call sites use, drawn from Hugeicons'
 * free Stroke Rounded set (`@hugeicons/core-free-icons`, MIT), one glyph
 * module per import so a bundle carries only the glyphs it uses.
 *
 * Components import from this module, never from an icon package, so the set
 * stays swappable in one place and every glyph gets the same defaults: 18px,
 * the size call sites were laid out for, and `aria-hidden`. The on-screen
 * stroke is the `--icon-stroke` token in globals.css, which every glyph here
 * takes through the `icon-stroke` class, so `strokeWidth` is accepted for
 * the icon contract but not drawn.
 */

import HugeAlert02Icon from "@hugeicons/core-free-icons/Alert02Icon";
import HugeAlertCircleIcon from "@hugeicons/core-free-icons/AlertCircleIcon";
import HugeArrowDown01Icon from "@hugeicons/core-free-icons/ArrowDown01Icon";
import HugeArrowDown02Icon from "@hugeicons/core-free-icons/ArrowDown02Icon";
import HugeArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon";
import HugeArrowLeft02Icon from "@hugeicons/core-free-icons/ArrowLeft02Icon";
import HugeArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon";
import HugeArrowRight02Icon from "@hugeicons/core-free-icons/ArrowRight02Icon";
import HugeArrowUp02Icon from "@hugeicons/core-free-icons/ArrowUp02Icon";
import HugeArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import HugeBookOpen01Icon from "@hugeicons/core-free-icons/BookOpen01Icon";
import HugeBookmark01Icon from "@hugeicons/core-free-icons/Bookmark01Icon";
import HugeBotIcon from "@hugeicons/core-free-icons/BotIcon";
import HugeBracesIcon from "@hugeicons/core-free-icons/BracesIcon";
import HugeBrainIcon from "@hugeicons/core-free-icons/BrainIcon";
import HugeBuilding03Icon from "@hugeicons/core-free-icons/Building03Icon";
import HugeBulbIcon from "@hugeicons/core-free-icons/BulbIcon";
import HugeCalendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon";
import HugeCancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import HugeCancelCircleIcon from "@hugeicons/core-free-icons/CancelCircleIcon";
import HugeChartLineData01Icon from "@hugeicons/core-free-icons/ChartLineData01Icon";
import HugeCheckListIcon from "@hugeicons/core-free-icons/CheckListIcon";
import HugeCheckmarkBadge01Icon from "@hugeicons/core-free-icons/CheckmarkBadge01Icon";
import HugeCheckmarkCircle02Icon from "@hugeicons/core-free-icons/CheckmarkCircle02Icon";
import HugeChipIcon from "@hugeicons/core-free-icons/ChipIcon";
import HugeCircleIcon from "@hugeicons/core-free-icons/CircleIcon";
import HugeClock01Icon from "@hugeicons/core-free-icons/Clock01Icon";
import HugeCodeIcon from "@hugeicons/core-free-icons/CodeIcon";
import HugeCogIcon from "@hugeicons/core-free-icons/CogIcon";
import HugeCoins01Icon from "@hugeicons/core-free-icons/Coins01Icon";
import HugeColorPickerIcon from "@hugeicons/core-free-icons/ColorPickerIcon";
import HugeCompassIcon from "@hugeicons/core-free-icons/CompassIcon";
import HugeComputerIcon from "@hugeicons/core-free-icons/ComputerIcon";
import HugeCookieIcon from "@hugeicons/core-free-icons/CookieIcon";
import HugeCopy01Icon from "@hugeicons/core-free-icons/Copy01Icon";
import HugeCornerDownLeftIcon from "@hugeicons/core-free-icons/CornerDownLeftIcon";
import HugeCornerDownRightIcon from "@hugeicons/core-free-icons/CornerDownRightIcon";
import HugeCreditCardIcon from "@hugeicons/core-free-icons/CreditCardIcon";
import HugeDashboardSpeed02Icon from "@hugeicons/core-free-icons/DashboardSpeed02Icon";
import HugeDelete02Icon from "@hugeicons/core-free-icons/Delete02Icon";
import HugeDownload01Icon from "@hugeicons/core-free-icons/Download01Icon";
import HugeFavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon";
import HugeFileEmpty02Icon from "@hugeicons/core-free-icons/FileEmpty02Icon";
import HugeFileTextIcon from "@hugeicons/core-free-icons/FileTextIcon";
import HugeFilterIcon from "@hugeicons/core-free-icons/FilterIcon";
import HugeFilterRemoveIcon from "@hugeicons/core-free-icons/FilterRemoveIcon";
import HugeFlaskConicalIcon from "@hugeicons/core-free-icons/FlaskConicalIcon";
import HugeFolder01Icon from "@hugeicons/core-free-icons/Folder01Icon";
import HugeGlobe02Icon from "@hugeicons/core-free-icons/Globe02Icon";
import HugeHandshakeIcon from "@hugeicons/core-free-icons/HandshakeIcon";
import HugeHashtagIcon from "@hugeicons/core-free-icons/HashtagIcon";
import HugeHeadsetIcon from "@hugeicons/core-free-icons/HeadsetIcon";
import HugeHelpCircleIcon from "@hugeicons/core-free-icons/HelpCircleIcon";
import HugeHistoryIcon from "@hugeicons/core-free-icons/HistoryIcon";
import HugeHome09Icon from "@hugeicons/core-free-icons/Home09Icon";
import HugeImage01Icon from "@hugeicons/core-free-icons/Image01Icon";
import HugeInboxIcon from "@hugeicons/core-free-icons/InboxIcon";
import HugeInformationCircleIcon from "@hugeicons/core-free-icons/InformationCircleIcon";
import HugeJusticeScale01Icon from "@hugeicons/core-free-icons/JusticeScale01Icon";
import HugeKey01Icon from "@hugeicons/core-free-icons/Key01Icon";
import HugeLayoutTwoColumnIcon from "@hugeicons/core-free-icons/LayoutTwoColumnIcon";
import HugeLibraryIcon from "@hugeicons/core-free-icons/LibraryIcon";
import HugeLink01Icon from "@hugeicons/core-free-icons/Link01Icon";
import HugeLinkSquare02Icon from "@hugeicons/core-free-icons/LinkSquare02Icon";
import HugeLoading03Icon from "@hugeicons/core-free-icons/Loading03Icon";
import HugeLogout03Icon from "@hugeicons/core-free-icons/Logout03Icon";
import HugeMail01Icon from "@hugeicons/core-free-icons/Mail01Icon";
import HugeMegaphone02Icon from "@hugeicons/core-free-icons/Megaphone02Icon";
import HugeMenu01Icon from "@hugeicons/core-free-icons/Menu01Icon";
import HugeMessage01Icon from "@hugeicons/core-free-icons/Message01Icon";
import HugeMinusSignIcon from "@hugeicons/core-free-icons/MinusSignIcon";
import HugeMoon02Icon from "@hugeicons/core-free-icons/Moon02Icon";
import HugeMoreHorizontalIcon from "@hugeicons/core-free-icons/MoreHorizontalIcon";
import HugeMoreVerticalIcon from "@hugeicons/core-free-icons/MoreVerticalIcon";
import HugeNews01Icon from "@hugeicons/core-free-icons/News01Icon";
import HugeNextIcon from "@hugeicons/core-free-icons/NextIcon";
import HugeNotification01Icon from "@hugeicons/core-free-icons/Notification01Icon";
import HugeOctagonAlertIcon from "@hugeicons/core-free-icons/OctagonAlertIcon";
import HugeOrbit01Icon from "@hugeicons/core-free-icons/Orbit01Icon";
import HugePackageIcon from "@hugeicons/core-free-icons/PackageIcon";
import HugePaintBoardIcon from "@hugeicons/core-free-icons/PaintBoardIcon";
import HugePaintBrush04Icon from "@hugeicons/core-free-icons/PaintBrush04Icon";
import HugePauseIcon from "@hugeicons/core-free-icons/PauseIcon";
import HugePencilEdit01Icon from "@hugeicons/core-free-icons/PencilEdit01Icon";
import HugePlayIcon from "@hugeicons/core-free-icons/PlayIcon";
import HugePlug01Icon from "@hugeicons/core-free-icons/Plug01Icon";
import HugePlusSignIcon from "@hugeicons/core-free-icons/PlusSignIcon";
import HugePulse01Icon from "@hugeicons/core-free-icons/Pulse01Icon";
import HugeRadar01Icon from "@hugeicons/core-free-icons/Radar01Icon";
import HugeRectangularIcon from "@hugeicons/core-free-icons/RectangularIcon";
import HugeRedo03Icon from "@hugeicons/core-free-icons/Redo03Icon";
import HugeRefreshCwIcon from "@hugeicons/core-free-icons/RefreshCwIcon";
import HugeRocket01Icon from "@hugeicons/core-free-icons/Rocket01Icon";
import HugeRoute01Icon from "@hugeicons/core-free-icons/Route01Icon";
import HugeRows3Icon from "@hugeicons/core-free-icons/Rows3Icon";
import HugeScanTextIcon from "@hugeicons/core-free-icons/ScanTextIcon";
import HugeSearch01Icon from "@hugeicons/core-free-icons/Search01Icon";
import HugeSecurityCheckIcon from "@hugeicons/core-free-icons/SecurityCheckIcon";
import HugeSentIcon from "@hugeicons/core-free-icons/SentIcon";
import HugeServerStack01Icon from "@hugeicons/core-free-icons/ServerStack01Icon";
import HugeSettings01Icon from "@hugeicons/core-free-icons/Settings01Icon";
import HugeShield01Icon from "@hugeicons/core-free-icons/Shield01Icon";
import HugeShoppingCart01Icon from "@hugeicons/core-free-icons/ShoppingCart01Icon";
import HugeSidebarLeftIcon from "@hugeicons/core-free-icons/SidebarLeftIcon";
import HugeSidebarRightIcon from "@hugeicons/core-free-icons/SidebarRightIcon";
import HugeSlidersHorizontalIcon from "@hugeicons/core-free-icons/SlidersHorizontalIcon";
import HugeSquareArrowExpand01Icon from "@hugeicons/core-free-icons/SquareArrowExpand01Icon";
import HugeSquareLock02Icon from "@hugeicons/core-free-icons/SquareLock02Icon";
import HugeStarIcon from "@hugeicons/core-free-icons/StarIcon";
import HugeSun03Icon from "@hugeicons/core-free-icons/Sun03Icon";
import HugeTag01Icon from "@hugeicons/core-free-icons/Tag01Icon";
import HugeTerminalIcon from "@hugeicons/core-free-icons/TerminalIcon";
import HugeTextAlignLeftIcon from "@hugeicons/core-free-icons/TextAlignLeftIcon";
import HugeThumbsDownIcon from "@hugeicons/core-free-icons/ThumbsDownIcon";
import HugeThumbsUpIcon from "@hugeicons/core-free-icons/ThumbsUpIcon";
import HugeTick02Icon from "@hugeicons/core-free-icons/Tick02Icon";
import HugeTrendingUpIcon from "@hugeicons/core-free-icons/TrendingUpIcon";
import HugeUndo02Icon from "@hugeicons/core-free-icons/Undo02Icon";
import HugeUnfoldMoreIcon from "@hugeicons/core-free-icons/UnfoldMoreIcon";
import HugeUpload01Icon from "@hugeicons/core-free-icons/Upload01Icon";
import HugeUserAdd01Icon from "@hugeicons/core-free-icons/UserAdd01Icon";
import HugeUserIcon from "@hugeicons/core-free-icons/UserIcon";
import HugeUserMultipleIcon from "@hugeicons/core-free-icons/UserMultipleIcon";
import HugeViewIcon from "@hugeicons/core-free-icons/ViewIcon";
import HugeViewOffSlashIcon from "@hugeicons/core-free-icons/ViewOffSlashIcon";
import HugeWrench01Icon from "@hugeicons/core-free-icons/Wrench01Icon";
import {
  HugeiconsIcon,
  type HugeiconsIconProps,
  type IconSvgElement,
} from "@hugeicons/react";
import { createElement } from "react";

export const ICON_SIZE = 18;
export const ICON_STROKE_WIDTH = 1.25;

export type IconProps = Omit<
  HugeiconsIconProps,
  "icon" | "altIcon" | "showAlt" | "strokeWidth"
> & { strokeWidth?: number | string };

/**
 * Collapsed side panels: the Hugeicons sidebar frame with a short handle inset
 * from the panel's edge, where `SidebarLeftIcon` and `SidebarRightIcon` draw
 * a full-height divider for the open panel. Toggles show the state a click
 * switches to, so an open panel's toggle draws the inset handle.
 */
const sidebarFrame =
  "M2 12C2 8.31087 2 6.4663 2.81382 5.15877C3.1149 4.67502 3.48891 4.25427 3.91891 3.91554C5.08116 3 6.72077 3 10 3H14C17.2792 3 18.9188 3 20.0811 3.91554C20.5111 4.25427 20.8851 4.67502 21.1862 5.15877C22 6.4663 22 8.31087 22 12C22 15.6891 22 17.5337 21.1862 18.8412C20.8851 19.325 20.5111 19.7457 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7457 3.1149 19.325 2.81382 18.8412C2 17.5337 2 15.6891 2 12Z";

function panelInset(handle: string): IconSvgElement {
  return [
    [
      "path",
      {
        d: sidebarFrame,
        stroke: "currentColor",
        strokeLinejoin: "round",
        strokeWidth: "1.5",
        key: "frame",
      },
    ],
    [
      "path",
      {
        d: handle,
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeWidth: "1.5",
        key: "handle",
      },
    ],
  ];
}

const SidebarLeftInset = panelInset("M6.5 9V15");
const SidebarRightInset = panelInset("M17.5 9V15");

/**
 * Path data for a glyph a component animates itself (a check that draws in
 * with pathLength), taken from the same Hugeicons module as `Check`.
 */
export const checkPath = String(HugeTick02Icon[0]?.[1].d);

function icon(glyph: IconSvgElement, name: string) {
  function Icon({ className, strokeWidth: _strokeWidth, ...props }: IconProps) {
    return createElement(HugeiconsIcon, {
      icon: glyph,
      size: ICON_SIZE,
      "aria-hidden": true,
      ...props,
      className: className ? `icon-stroke ${className}` : "icon-stroke",
    });
  }
  Icon.displayName = name;
  return Icon;
}

export const Activity = /* @__PURE__ */ icon(HugePulse01Icon, "Activity");
export const AiDeveloper = /* @__PURE__ */ icon(HugeBotIcon, "AiDeveloper");
export const ArrowDownIcon = /* @__PURE__ */ icon(
  HugeArrowDown02Icon,
  "ArrowDownIcon",
);
export const ArrowLeft = /* @__PURE__ */ icon(HugeArrowLeft02Icon, "ArrowLeft");
export const ArrowRight = /* @__PURE__ */ icon(
  HugeArrowRight02Icon,
  "ArrowRight",
);
export const ArrowUp = /* @__PURE__ */ icon(HugeArrowUp02Icon, "ArrowUp");
export const ArrowUpRight = /* @__PURE__ */ icon(
  HugeArrowUpRight01Icon,
  "ArrowUpRight",
);
export const BadgeCheck = /* @__PURE__ */ icon(
  HugeCheckmarkBadge01Icon,
  "BadgeCheck",
);
export const Bell = /* @__PURE__ */ icon(HugeNotification01Icon, "Bell");
export const BookOpen = /* @__PURE__ */ icon(HugeBookOpen01Icon, "BookOpen");
export const Bookmark = /* @__PURE__ */ icon(HugeBookmark01Icon, "Bookmark");
export const Box = /* @__PURE__ */ icon(HugePackageIcon, "Box");
export const Braces = /* @__PURE__ */ icon(HugeBracesIcon, "Braces");
export const Brain = /* @__PURE__ */ icon(HugeBrainIcon, "Brain");
export const Calendar = /* @__PURE__ */ icon(HugeCalendar03Icon, "Calendar");
export const ChartLine = /* @__PURE__ */ icon(
  HugeChartLineData01Icon,
  "ChartLine",
);
export const Check = /* @__PURE__ */ icon(HugeTick02Icon, "Check");
export const CheckIcon = /* @__PURE__ */ icon(HugeTick02Icon, "CheckIcon");
export const ChevronDown = /* @__PURE__ */ icon(
  HugeArrowDown01Icon,
  "ChevronDown",
);
export const ChevronDownIcon = /* @__PURE__ */ icon(
  HugeArrowDown01Icon,
  "ChevronDownIcon",
);
export const ChevronLeftIcon = /* @__PURE__ */ icon(
  HugeArrowLeft01Icon,
  "ChevronLeftIcon",
);
export const ChevronRight = /* @__PURE__ */ icon(
  HugeArrowRight01Icon,
  "ChevronRight",
);
export const ChevronRightIcon = /* @__PURE__ */ icon(
  HugeArrowRight01Icon,
  "ChevronRightIcon",
);
export const ChevronsUpDown = /* @__PURE__ */ icon(
  HugeUnfoldMoreIcon,
  "ChevronsUpDown",
);
export const Circle = /* @__PURE__ */ icon(HugeCircleIcon, "Circle");
export const CircleAlert = /* @__PURE__ */ icon(
  HugeAlertCircleIcon,
  "CircleAlert",
);
export const CircleCheckIcon = /* @__PURE__ */ icon(
  HugeCheckmarkCircle02Icon,
  "CircleCheckIcon",
);
export const CircleHelp = /* @__PURE__ */ icon(
  HugeHelpCircleIcon,
  "CircleHelp",
);
export const Clock = /* @__PURE__ */ icon(HugeClock01Icon, "Clock");
export const Code = /* @__PURE__ */ icon(HugeCodeIcon, "Code");
export const Cog = /* @__PURE__ */ icon(HugeCogIcon, "Cog");
export const Coins = /* @__PURE__ */ icon(HugeCoins01Icon, "Coins");
export const Compass = /* @__PURE__ */ icon(HugeCompassIcon, "Compass");
export const Cookie = /* @__PURE__ */ icon(HugeCookieIcon, "Cookie");
export const Copy = /* @__PURE__ */ icon(HugeCopy01Icon, "Copy");
export const CornerDownLeft = /* @__PURE__ */ icon(
  HugeCornerDownLeftIcon,
  "CornerDownLeft",
);
export const CornerDownRight = /* @__PURE__ */ icon(
  HugeCornerDownRightIcon,
  "CornerDownRight",
);
export const Cpu = /* @__PURE__ */ icon(HugeChipIcon, "Cpu");
export const CreditCard = /* @__PURE__ */ icon(
  HugeCreditCardIcon,
  "CreditCard",
);
export const Dot = /* @__PURE__ */ icon(HugeCircleIcon, "Dot");
export const DownloadIcon = /* @__PURE__ */ icon(
  HugeDownload01Icon,
  "DownloadIcon",
);
export const Eye = /* @__PURE__ */ icon(HugeViewIcon, "Eye");
export const EyeSlash = /* @__PURE__ */ icon(HugeViewOffSlashIcon, "EyeSlash");
export const FileIcon = /* @__PURE__ */ icon(HugeFileEmpty02Icon, "FileIcon");
export const FileText = /* @__PURE__ */ icon(HugeFileTextIcon, "FileText");
export const FilterIcon = /* @__PURE__ */ icon(HugeFilterIcon, "FilterIcon");
export const FilterX = /* @__PURE__ */ icon(HugeFilterRemoveIcon, "FilterX");
export const FlaskConical = /* @__PURE__ */ icon(
  HugeFlaskConicalIcon,
  "FlaskConical",
);
export const Folder4 = /* @__PURE__ */ icon(HugeFolder01Icon, "Folder4");
export const Gauge = /* @__PURE__ */ icon(HugeDashboardSpeed02Icon, "Gauge");
export const Globe = /* @__PURE__ */ icon(HugeGlobe02Icon, "Globe");
export const Handshake = /* @__PURE__ */ icon(HugeHandshakeIcon, "Handshake");
export const Hash = /* @__PURE__ */ icon(HugeHashtagIcon, "Hash");
export const Headset = /* @__PURE__ */ icon(HugeHeadsetIcon, "Headset");
export const Heart = /* @__PURE__ */ icon(HugeFavouriteIcon, "Heart");
export const History = /* @__PURE__ */ icon(HugeHistoryIcon, "History");
export const Home = /* @__PURE__ */ icon(HugeHome09Icon, "Home");
export const ImageIcon = /* @__PURE__ */ icon(HugeImage01Icon, "ImageIcon");
export const Inbox = /* @__PURE__ */ icon(HugeInboxIcon, "Inbox");
export const InfoIcon = /* @__PURE__ */ icon(
  HugeInformationCircleIcon,
  "InfoIcon",
);
export const Key = /* @__PURE__ */ icon(HugeKey01Icon, "Key");
export const LayoutLeftIcon = /* @__PURE__ */ icon(
  SidebarLeftInset,
  "LayoutLeftIcon",
);
export const LayoutRightIcon = /* @__PURE__ */ icon(
  SidebarRightInset,
  "LayoutRightIcon",
);
export const Lightbulb = /* @__PURE__ */ icon(HugeBulbIcon, "Lightbulb");
export const Link = /* @__PURE__ */ icon(HugeLink01Icon, "Link");
export const ListIcon = /* @__PURE__ */ icon(HugeCheckListIcon, "ListIcon");
export const Loader = /* @__PURE__ */ icon(HugeLoading03Icon, "Loader");
export const Loader2Icon = /* @__PURE__ */ icon(
  HugeLoading03Icon,
  "Loader2Icon",
);
export const Lock = /* @__PURE__ */ icon(HugeSquareLock02Icon, "Lock");
export const Mail = /* @__PURE__ */ icon(HugeMail01Icon, "Mail");
export const Megaphone = /* @__PURE__ */ icon(HugeMegaphone02Icon, "Megaphone");
export const Menu = /* @__PURE__ */ icon(HugeMenu01Icon, "Menu");
export const MessageCircle = /* @__PURE__ */ icon(
  HugeMessage01Icon,
  "MessageCircle",
);
export const MinusIcon = /* @__PURE__ */ icon(HugeMinusSignIcon, "MinusIcon");
export const Monitor = /* @__PURE__ */ icon(HugeComputerIcon, "Monitor");
export const Moon = /* @__PURE__ */ icon(HugeMoon02Icon, "Moon");
export const MoreHorizontalIcon = /* @__PURE__ */ icon(
  HugeMoreHorizontalIcon,
  "MoreHorizontalIcon",
);
export const MoreVerticalIcon = /* @__PURE__ */ icon(
  HugeMoreVerticalIcon,
  "MoreVerticalIcon",
);
export const Newspaper = /* @__PURE__ */ icon(HugeNews01Icon, "Newspaper");
export const OctagonAlert = /* @__PURE__ */ icon(
  HugeOctagonAlertIcon,
  "OctagonAlert",
);
export const OctagonXIcon = /* @__PURE__ */ icon(
  HugeCancelCircleIcon,
  "OctagonXIcon",
);
export const Office = /* @__PURE__ */ icon(HugeBuilding03Icon, "Office");
export const OpenRectArrowOut = /* @__PURE__ */ icon(
  HugeLogout03Icon,
  "OpenRectArrowOut",
);
export const OrbitSparkle = /* @__PURE__ */ icon(
  HugeOrbit01Icon,
  "OrbitSparkle",
);
export const Paintbrush = /* @__PURE__ */ icon(
  HugePaintBrush04Icon,
  "Paintbrush",
);
export const Palette = /* @__PURE__ */ icon(HugePaintBoardIcon, "Palette");
export const Pause = /* @__PURE__ */ icon(HugePauseIcon, "Pause");
export const Pencil = /* @__PURE__ */ icon(HugePencilEdit01Icon, "Pencil");
export const Pipette = /* @__PURE__ */ icon(HugeColorPickerIcon, "Pipette");
export const Play = /* @__PURE__ */ icon(HugePlayIcon, "Play");
export const Plug = /* @__PURE__ */ icon(HugePlug01Icon, "Plug");
export const Plus = /* @__PURE__ */ icon(HugePlusSignIcon, "Plus");
export const Radar = /* @__PURE__ */ icon(HugeRadar01Icon, "Radar");
export const RectangleHorizontal = /* @__PURE__ */ icon(
  HugeRectangularIcon,
  "RectangleHorizontal",
);
export const Redo3 = /* @__PURE__ */ icon(HugeRedo03Icon, "Redo3");
export const RefreshCw = /* @__PURE__ */ icon(HugeRefreshCwIcon, "RefreshCw");
export const Rocket = /* @__PURE__ */ icon(HugeRocket01Icon, "Rocket");
export const RotateCcw = /* @__PURE__ */ icon(HugeUndo02Icon, "RotateCcw");
export const Route = /* @__PURE__ */ icon(HugeRoute01Icon, "Route");
export const Rows3 = /* @__PURE__ */ icon(HugeRows3Icon, "Rows3");
export const Scale = /* @__PURE__ */ icon(HugeJusticeScale01Icon, "Scale");
export const Scaling = /* @__PURE__ */ icon(
  HugeSquareArrowExpand01Icon,
  "Scaling",
);
export const ScanText = /* @__PURE__ */ icon(HugeScanTextIcon, "ScanText");
export const Search = /* @__PURE__ */ icon(HugeSearch01Icon, "Search");
export const SearchIcon = /* @__PURE__ */ icon(HugeSearch01Icon, "SearchIcon");
export const Send = /* @__PURE__ */ icon(HugeSentIcon, "Send");
export const Server = /* @__PURE__ */ icon(HugeServerStack01Icon, "Server");
export const Settings = /* @__PURE__ */ icon(HugeSettings01Icon, "Settings");
export const ShareUpRight = /* @__PURE__ */ icon(
  HugeLinkSquare02Icon,
  "ShareUpRight",
);
export const Shield = /* @__PURE__ */ icon(HugeShield01Icon, "Shield");
export const ShieldCheck = /* @__PURE__ */ icon(
  HugeSecurityCheckIcon,
  "ShieldCheck",
);
export const ShoppingCart = /* @__PURE__ */ icon(
  HugeShoppingCart01Icon,
  "ShoppingCart",
);
export const SidebarLeftIcon = /* @__PURE__ */ icon(
  HugeSidebarLeftIcon,
  "SidebarLeftIcon",
);
export const SidebarRightIcon = /* @__PURE__ */ icon(
  HugeSidebarRightIcon,
  "SidebarRightIcon",
);
export const SkipForward = /* @__PURE__ */ icon(HugeNextIcon, "SkipForward");
export const SlidersHorizontal = /* @__PURE__ */ icon(
  HugeSlidersHorizontalIcon,
  "SlidersHorizontal",
);
export const SplitViewIcon = /* @__PURE__ */ icon(
  HugeLayoutTwoColumnIcon,
  "SplitViewIcon",
);
export const SquareLibrary = /* @__PURE__ */ icon(
  HugeLibraryIcon,
  "SquareLibrary",
);
export const Star = /* @__PURE__ */ icon(HugeStarIcon, "Star");
export const Sun = /* @__PURE__ */ icon(HugeSun03Icon, "Sun");
export const Tags = /* @__PURE__ */ icon(HugeTag01Icon, "Tags");
export const Terminal = /* @__PURE__ */ icon(HugeTerminalIcon, "Terminal");
export const TextAlignStart = /* @__PURE__ */ icon(
  HugeTextAlignLeftIcon,
  "TextAlignStart",
);
export const ThumbsDown = /* @__PURE__ */ icon(
  HugeThumbsDownIcon,
  "ThumbsDown",
);
export const ThumbsUp = /* @__PURE__ */ icon(HugeThumbsUpIcon, "ThumbsUp");
export const Trash2 = /* @__PURE__ */ icon(HugeDelete02Icon, "Trash2");
export const TrendingUp = /* @__PURE__ */ icon(
  HugeTrendingUpIcon,
  "TrendingUp",
);
export const TriangleAlertIcon = /* @__PURE__ */ icon(
  HugeAlert02Icon,
  "TriangleAlertIcon",
);
export const Upload = /* @__PURE__ */ icon(HugeUpload01Icon, "Upload");
export const User = /* @__PURE__ */ icon(HugeUserIcon, "User");
export const UserPlus = /* @__PURE__ */ icon(HugeUserAdd01Icon, "UserPlus");
export const Users = /* @__PURE__ */ icon(HugeUserMultipleIcon, "Users");
export const WrenchScrewdriver = /* @__PURE__ */ icon(
  HugeWrench01Icon,
  "WrenchScrewdriver",
);
export const X = /* @__PURE__ */ icon(HugeCancel01Icon, "X");
export const XIcon = /* @__PURE__ */ icon(HugeCancel01Icon, "XIcon");
