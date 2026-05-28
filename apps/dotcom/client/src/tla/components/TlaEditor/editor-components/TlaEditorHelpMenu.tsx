import { DefaultHelpMenu, TldrawUiMenuGroup } from 'tldraw'
import {
	CookieConsentMenuItem,
	DotDevMenuItem,
	GiveUsFeedbackMenuItem,
	LegalSummaryMenuItem,
	UserManualMenuItem,
} from '../../menu-items/menu-items'

export function TlaEditorHelpMenu() {
	return (
		<DefaultHelpMenu>
			<TldrawUiMenuGroup id="support">
				<UserManualMenuItem />
				<GiveUsFeedbackMenuItem />
				<DotDevMenuItem />
			</TldrawUiMenuGroup>
			<TldrawUiMenuGroup id="legal">
				<LegalSummaryMenuItem />
				<CookieConsentMenuItem />
			</TldrawUiMenuGroup>
		</DefaultHelpMenu>
	)
}
