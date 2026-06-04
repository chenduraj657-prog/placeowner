import { withNavigation } from '../../Common/withNavigation';
import { connect } from 'react-redux';
import LoginMainComponent from '../../Components/Screens/Login/LoginMain';
import { LoginRequest } from './Login-slice';

const mapStateToProps = (state) => {
  return {
    loading: state.login?.loading || false,
    error: state.login?.error || null,
    logindata: state.login?.logindata || null,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    LoginRequest: (data) => dispatch(LoginRequest(data)),
  };
};

export default withNavigation(
  connect(mapStateToProps, mapDispatchToProps)(LoginMainComponent)
);